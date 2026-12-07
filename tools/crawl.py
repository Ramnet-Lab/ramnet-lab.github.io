#!/usr/bin/env python3
"""Build graph.json for the orbital graph.

Starts at ROOT and walks the "following" graph DEPTH hops out. For every
account it records profile basics, who it follows (capped), and the TOP repos
it has starred, ranked by stargazer count. Accounts that star nothing (most
orgs) show their own most-starred repos instead. Branch lists are fetched once per
repo so planets can carry their branches as moons.

Run by hand from the repo root:
    GH_TOKEN=$(gh auth token) python3 tools/crawl.py
The token is only used for the API calls; nothing about it is written out.
"""
import json, os, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

ROOT = 'Ramnet-Lab'
DEPTH = 2          # hops of "following" to chart
FOLLOW_CAP = 8     # follows kept per account (root keeps all)
TOP = 10           # starred repos per account, by stargazers
STAR_PAGES = 10    # up to 1000 starred repos scanned per account
MOONS = 7          # branch names kept per repo
OUT = os.path.join(os.path.dirname(__file__), '..', 'graph.json')
TOKEN = os.environ.get('GH_TOKEN') or os.environ.get('GITHUB_TOKEN')


def get(path):
    hdr = {'Accept': 'application/vnd.github+json', 'User-Agent': 'orbital-graph-crawler'}
    if TOKEN:
        hdr['Authorization'] = 'Bearer ' + TOKEN
    req = urllib.request.Request('https://api.github.com/' + path, headers=hdr)
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (404, 409, 451):
                return None
            if e.code in (403, 429, 502, 503) and attempt < 3:
                time.sleep(20 * (attempt + 1))
                continue
            raise
        except urllib.error.URLError:
            if attempt < 3:
                time.sleep(5)
                continue
            raise


def account(login):
    u = get('users/' + login) or {}
    fol = get('users/%s/following?per_page=100' % login) or []
    stars = []
    for page in range(1, STAR_PAGES + 1):
        batch = get('users/%s/starred?per_page=100&page=%d' % (login, page)) or []
        stars += [r for r in batch if not r.get('private')]
        if len(batch) < 100:
            break
    mode = 'starred'
    if not stars:  # orgs and quiet accounts star nothing: show their own repos
        mode = 'own'
        stars = [r for r in (get('users/%s/repos?per_page=100&type=owner' % login) or []) if not r.get('private')]
    stars.sort(key=lambda r: r.get('stargazers_count', 0), reverse=True)
    return {
        'login': login,
        'name': u.get('name') or '',
        'bio': (u.get('bio') or '')[:240],
        'av': u.get('avatar_url') or '',
        'fw': u.get('followers', 0),
        'fg': u.get('following', 0),
        'rp': u.get('public_repos', 0),
        'org': u.get('type') == 'Organization',
        'follows': [f['login'] for f in fol],
        'mode': mode,
        'scanned': len(stars),
        'top': stars[:TOP],
    }


def main():
    accounts, repos, depth = {}, {}, {ROOT: 0}
    frontier = [ROOT]
    with ThreadPoolExecutor(6) as pool:
        for d in range(DEPTH + 1):
            got = list(pool.map(account, frontier))
            nxt = []
            for a in got:
                login = a['login']
                cap = None if login == ROOT else FOLLOW_CAP
                a['follows'] = a['follows'][:cap]
                a['depth'] = depth[login]
                top = []
                for r in a.pop('top'):
                    full = r['full_name']
                    if full not in repos:
                        repos[full] = {
                            'n': r['name'], 'full': full, 'sg': r.get('stargazers_count', 0),
                            'lang': r.get('language') or '', 'd': (r.get('description') or '')[:240],
                            'owner': r['owner']['login'], 'db': r.get('default_branch') or 'main',
                            'url': r.get('html_url') or '', 'by': [],
                        }
                    if a['mode'] == 'starred':
                        repos[full]['by'].append(login)
                    top.append(full)
                a['top'] = top
                accounts[login] = a
                if d < DEPTH:
                    for f in a['follows']:
                        if f not in depth:
                            depth[f] = d + 1
                            nxt.append(f)
            print('depth %d: %d accounts charted, %d next' % (d, len(got), len(nxt)))
            frontier = nxt

        def branches(full):
            b = get('repos/%s/branches?per_page=100' % full) or []
            return full, [x['name'] for x in b]

        for full, names in pool.map(branches, list(repos)):
            r = repos[full]
            db = r['db']
            ordered = ([db] if db in names else []) + [n for n in names if n != db]
            r['b'] = (ordered or [db])[:MOONS]
            r['nb'] = len(names) or 1
    print('%d repos, %d accounts' % (len(repos), len(accounts)))
    with open(OUT, 'w') as f:
        json.dump({'root': ROOT, 'built': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
                   'accounts': accounts, 'repos': repos}, f, separators=(',', ':'))


if __name__ == '__main__':
    main()
