#!/usr/bin/env python3
"""Build graph.json for the orbital graph.

Starts at ROOT and grows the galaxy along "following" links. Each round it
charts the uncharted accounts that the most charted accounts already follow,
so the crawl heads for the hubs of the network rather than whoever comes
first in a follow list. For every account it records profile basics, its
full follow list (kept as edges wherever it points inside the galaxy) and the
TOP repos it has starred, ranked by stargazers. Accounts that star nothing
(most orgs) show their own most-starred repos instead. Branch lists are
fetched once per repo so planets carry their branches as moons.

After the crawl it finds communities (label propagation) and lays the galaxy
out (force-directed, numpy), so the page does not have to.

Every API answer is cached under tools/.cache, so a rerun only fetches what
is new or older than CACHE_DAYS. Stop it any time and run it again.

Run by hand from the repo root:
    GH_TOKEN=$(gh auth token) python3 tools/crawl.py
    MAX_ACCOUNTS=2000 GH_TOKEN=$(gh auth token) python3 tools/crawl.py
The token is only used for the API calls; nothing about it is written out.
"""
import hashlib, json, os, random, subprocess, time, urllib.error, urllib.request
from collections import Counter, defaultdict, deque
from concurrent.futures import ThreadPoolExecutor

import networkx as nx
import numpy as np

ROOT = 'Ramnet-Lab'
MAX_ACCOUNTS = int(os.environ.get('MAX_ACCOUNTS', 1000))
GROW = int(os.environ.get('GROW', 0))          # if set: chart this many more than graph.json holds
RESERVE = int(os.environ.get('RESERVE', 40))   # API calls per hour left untouched for everything else
CHECKPOINT_MIN = float(os.environ.get('CHECKPOINT_MIN', 1))  # publish every round, at most once a minute
PUBLISH = os.environ.get('PUBLISH') == '1'     # commit and push graph.json at each checkpoint
PREV, PREV_N = {}, 0
BATCH = 40          # accounts charted per round before re-ranking candidates
FOLLOW_PAGES = 5    # up to 500 follows read per account
UNCHARTED = 4       # follows outside the galaxy kept per account, for live exploration
TOP = 10            # starred repos per account, by stargazers
OWN = 6             # the account's own published repos, by stargazers
OWN_PAGES = 3
STAR_PAGES = 10     # up to 1000 starred repos scanned per account
MOONS = 7           # branch names kept per repo
CACHE_DAYS = 14
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.dirname(HERE)
OUT = os.path.join(HERE, '..', 'graph.json')
CACHE = os.path.join(HERE, '.cache')
TOKEN = os.environ.get('GH_TOKEN') or os.environ.get('GITHUB_TOKEN')


def cpath(kind, key):
    return os.path.join(CACHE, kind, hashlib.sha1(key.encode()).hexdigest()[:16] + '.json')


def cached(kind, key, fn):
    p = cpath(kind, key)
    if os.path.exists(p) and time.time() - os.path.getmtime(p) < CACHE_DAYS * 86400:
        with open(p) as f:
            return json.load(f)
    v = fn()
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p + '.tmp', 'w') as f:
        json.dump(v, f)
    os.replace(p + '.tmp', p)
    return v


def get(path):
    hdr = {'Accept': 'application/vnd.github+json', 'User-Agent': 'orbital-graph-crawler'}
    if TOKEN:
        hdr['Authorization'] = 'Bearer ' + TOKEN
    req = urllib.request.Request('https://api.github.com/' + path, headers=hdr)
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                left = int(r.headers.get('X-RateLimit-Remaining', 999))
                body = json.load(r)
                if left < RESERVE:
                    wait = int(r.headers.get('X-RateLimit-Reset', time.time() + 60)) - time.time() + 5
                    print('  rate limit nearly spent, sleeping %d min' % (wait // 60 + 1), flush=True)
                    time.sleep(max(wait, 5))
                return body
        except urllib.error.HTTPError as e:
            if e.code in (404, 409, 410, 451, 422):
                return None
            if e.code in (403, 429) and e.headers.get('X-RateLimit-Remaining') == '0':
                wait = int(e.headers.get('X-RateLimit-Reset', time.time() + 60)) - time.time() + 5
                print('  rate limit hit, sleeping %d min' % (wait // 60 + 1), flush=True)
                time.sleep(max(wait, 5))
                continue
            if e.code in (403, 429, 500, 502, 503) and attempt < 5:
                time.sleep(15 * (attempt + 1))
                continue
            raise
        except (urllib.error.URLError, TimeoutError):
            if attempt < 5:
                time.sleep(5)
                continue
            raise


def gql(query):
    """POST a GraphQL query. GraphQL has its own hourly budget, separate from REST."""
    body = json.dumps({'query': query}).encode()
    hdr = {'Content-Type': 'application/json', 'User-Agent': 'orbital-graph-crawler', 'Authorization': 'Bearer ' + (TOKEN or '')}
    for attempt in range(6):
        try:
            req = urllib.request.Request('https://api.github.com/graphql', data=body, headers=hdr)
            with urllib.request.urlopen(req, timeout=60) as r:
                left = int(r.headers.get('X-RateLimit-Remaining', 999))
                out = json.load(r)
                if left < 50:
                    wait = int(r.headers.get('X-RateLimit-Reset', time.time() + 60)) - time.time() + 5
                    print('  GraphQL budget nearly spent, sleeping %d min' % (wait // 60 + 1), flush=True)
                    time.sleep(max(wait, 5))
                return out.get('data') or {}
        except urllib.error.HTTPError as e:
            if e.code in (403, 429, 502, 503, 504) and attempt < 5:
                time.sleep(20 * (attempt + 1))
                continue
            raise
        except (urllib.error.URLError, TimeoutError):
            if attempt < 5:
                time.sleep(5)
                continue
            raise


def cput(kind, key, v):
    p = cpath(kind, key)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p + '.tmp', 'w') as f:
        json.dump(v, f)
    os.replace(p + '.tmp', p)


def fresh(kind, key):
    p = cpath(kind, key)
    return os.path.exists(p) and time.time() - os.path.getmtime(p) < CACHE_DAYS * 86400


def prefetch_branches(fulls, chunk=40):
    """Fill the branch cache for many repos at once through GraphQL."""
    todo = [f for f in fulls if not fresh('br', f.lower())]
    if todo:
        print('  GraphQL: branches of %d repos' % len(todo), flush=True)
    for i in range(0, len(todo), chunk):
        part = todo[i:i + chunk]
        q = '{' + ' '.join('r%d: repository(owner: %s, name: %s) { refs(refPrefix: "refs/heads/", first: 100) { nodes { name } } }' % (
            k, json.dumps(f.split('/')[0]), json.dumps(f.split('/', 1)[1])) for k, f in enumerate(part)) + '}'
        try:
            d = gql(q)
        except urllib.error.HTTPError:
            continue  # leave these for the REST fallback
        for k, f in enumerate(part):
            r = d.get('r%d' % k)
            if r is not None:
                cput('br', f.lower(), [n['name'] for n in r['refs']['nodes']] if r.get('refs') else [])


def prefetch_own(logins, chunk=15):
    """Fill the own-repos cache for many accounts at once through GraphQL."""
    todo = [l for l in logins if not fresh('own', l.lower())]
    if todo:
        print('  GraphQL: own repos of %d accounts' % len(todo), flush=True)
    for i in range(0, len(todo), chunk):
        part = todo[i:i + chunk]
        q = '{' + ' '.join('u%d: repositoryOwner(login: %s) { repositories(first: %d, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC, orderBy: {field: STARGAZERS, direction: DESC}) { nodes { name nameWithOwner stargazerCount description url owner { login } primaryLanguage { name } defaultBranchRef { name } } } }' % (
            k, json.dumps(l), OWN) for k, l in enumerate(part)) + '}'
        try:
            d = gql(q)
        except urllib.error.HTTPError:
            continue
        for k, l in enumerate(part):
            u = d.get('u%d' % k)
            if u is None:
                continue
            cput('own', l.lower(), [{
                'n': r['name'], 'full': r['nameWithOwner'], 'sg': r['stargazerCount'],
                'lang': (r.get('primaryLanguage') or {}).get('name') or '', 'd': (r.get('description') or '')[:200],
                'owner': r['owner']['login'], 'db': (r.get('defaultBranchRef') or {}).get('name') or 'main',
                'url': r['url']} for r in u['repositories']['nodes']])


def slim(r):
    return {
        'n': r['name'], 'full': r['full_name'], 'sg': r.get('stargazers_count', 0),
        'lang': r.get('language') or '', 'd': (r.get('description') or '')[:200],
        'owner': r['owner']['login'], 'db': r.get('default_branch') or 'main',
        'url': r.get('html_url') or '',
    }


def fetch_account(login):
    u = get('users/' + login)
    if not u:
        return None
    fol = []
    for page in range(1, FOLLOW_PAGES + 1):
        batch = get('users/%s/following?per_page=100&page=%d' % (login, page)) or []
        fol += [f['login'] for f in batch]
        if len(batch) < 100:
            break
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
        'login': u.get('login') or login,
        'name': u.get('name') or '',
        'bio': (u.get('bio') or '')[:240],
        'av': u.get('avatar_url') or '',
        'fw': u.get('followers', 0),
        'fg': u.get('following', 0),
        'rp': u.get('public_repos', 0),
        'org': u.get('type') == 'Organization',
        'follows': fol,
        'mode': mode,
        'scanned': len(stars),
        'top': [slim(r) for r in stars[:TOP]],
    }


def account(login):
    return cached('acct', login.lower(), lambda: fetch_account(login))


def own_repos(login):
    def f():
        out = []
        for page in range(1, OWN_PAGES + 1):
            batch = get('users/%s/repos?per_page=100&type=owner&page=%d' % (login, page)) or []
            out += [r for r in batch if not r.get('private') and not r.get('fork')]
            if len(batch) < 100:
                break
        out.sort(key=lambda r: r.get('stargazers_count', 0), reverse=True)
        return [slim(r) for r in out[:OWN]]
    return cached('own', login.lower(), f)


def branches(full):
    def f():
        b = get('repos/%s/branches?per_page=100' % full) or []
        return [x['name'] for x in b]
    return full, cached('br', full.lower(), f)


def crawl():
    accounts, dead = {}, set()
    low = {}  # lowercased login -> charted login
    queue = [ROOT]
    last = time.time()
    with ThreadPoolExecutor(8) as pool:
        while queue and len(accounts) < MAX_ACCOUNTS:
            for login, a in zip(queue, pool.map(account, queue)):
                if not a:
                    dead.add(login.lower())
                    continue
                accounts[a['login']] = a
                low[a['login'].lower()] = a['login']
            score = Counter()
            for a in accounts.values():
                for f in set(a['follows']):
                    if f.lower() not in low and f.lower() not in dead:
                        score[f] += 1
            room = MAX_ACCOUNTS - len(accounts)
            root_f = [f for f in accounts[ROOT]['follows'] if f.lower() not in low and f.lower() not in dead]
            ranked = root_f + [f for f, _ in sorted(score.items(), key=lambda kv: (-kv[1], hashlib.sha1(kv[0].lower().encode()).hexdigest())) if f not in root_f]
            queue = ranked[:min(BATCH if len(accounts) > 1 else 200, room)]
            top = score.most_common(1)
            print('%d accounts charted, %d candidates%s' % (
                len(accounts), len(score), ', next hub @%s (%d links)' % top[0] if top else ''), flush=True)
            if queue and time.time() - last > CHECKPOINT_MIN * 60 and len(accounts) > PREV_N:
                publish(accounts, low, pool)
                last = time.time()
        publish(accounts, low, pool)


def publish(accounts, low, pool):
    """Write graph.json for the accounts charted so far (and push it if PUBLISH is set)."""
    starred = [a for a in accounts.values() if a['mode'] == 'starred' and 'own' not in a]
    if starred:
        print('reading own repos of %d accounts' % len(starred), flush=True)
        prefetch_own([a['login'] for a in starred])
        for a, own in zip(starred, pool.map(lambda a: own_repos(a['login']), starred)):
            a['own'] = own
    repos = {}
    for a in accounts.values():
        for r in a.get('own', []):
            repos.setdefault(r['full'], dict(r, by=[]))
        for r in a['top']:
            repos.setdefault(r['full'], dict(r, by=[]))
            if a['mode'] == 'starred':
                repos[r['full']]['by'].append(a['login'])
    print('reading branches of %d repos' % len(repos), flush=True)
    prefetch_branches(list(repos))
    for full, names in pool.map(branches, list(repos)):
        r = repos[full]
        db = r['db']
        ordered = ([db] if db in names else []) + [n for n in names if n != db]
        r['b'] = (ordered or [db])[:MOONS]
        r['nb'] = len(names) or 1
    build(accounts, repos, low)
    if PUBLISH:
        n = len(accounts)
        try:
            subprocess.run(['git', 'add', 'graph.json'], cwd=ROOT_DIR, check=True)
            if subprocess.run(['git', 'diff', '--cached', '--quiet', '--', 'graph.json'], cwd=ROOT_DIR).returncode:
                subprocess.run(['git', 'commit', '-q', '-m', 'Galaxy grows to %d systems' % n, '--', 'graph.json'], cwd=ROOT_DIR, check=True)
                subprocess.run(['git', 'pull', '-q', '--rebase', '--autostash', 'origin', 'main'], cwd=ROOT_DIR, check=True)
                subprocess.run(['git', 'push', '-q', 'origin', 'main'], cwd=ROOT_DIR, check=True)
                print('published %d systems' % n, flush=True)
        except subprocess.CalledProcessError as e:
            print('publish failed: %s' % e, flush=True)


def communities(ids, nbr):
    """Louvain communities, seeded so the same graph always gives the same answer. Numbered by size."""
    G = nx.Graph()
    G.add_nodes_from(ids)
    for l in ids:
        for t in nbr[l]:
            G.add_edge(l, t)
    parts = sorted(nx.community.louvain_communities(G, seed=7, resolution=1.5), key=len, reverse=True)
    return {l: k for k, part in enumerate(parts) for l in part}


def layout(ids, edges, comm, root, prev, nbr):
    """Two levels: lay the communities out as discs, then each community's members inside its disc.
    Systems already on the map seed the layout so it shifts gently from one publish to the next."""
    rnd = np.random.default_rng(11)
    members = defaultdict(list)
    for l in ids:
        members[comm[l]].append(l)
    # community graph, weighted by the follows between them
    CG = nx.Graph()
    CG.add_nodes_from(members)
    for a, b in edges:
        ca, cb = comm[a], comm[b]
        if ca != cb:
            w = CG.get_edge_data(ca, cb, {'weight': 0})['weight']
            CG.add_edge(ca, cb, weight=w + 1)
    rad = {c: .1 * np.sqrt(len(m)) for c, m in members.items()}
    init = {}
    for c, m in members.items():
        known = [prev[l] for l in m if l in prev]
        init[c] = np.mean(known, 0) if known else rnd.uniform(-1, 1, 2)
    cpos = nx.spring_layout(CG, pos=init, weight='weight', seed=7, iterations=200, k=1.2 / np.sqrt(max(len(members), 1)))
    cpos = {c: np.array(p, dtype=float) for c, p in cpos.items()}
    span = max(np.abs(np.array(list(cpos.values()))).max(), 1e-6)
    total = sum(rad.values())
    for c in cpos:
        cpos[c] = cpos[c] / span * total * .9
    # push overlapping discs apart
    cs = list(cpos)
    for _ in range(300):
        moved = False
        for i in range(len(cs)):
            for j in range(i + 1, len(cs)):
                a, b = cs[i], cs[j]
                d = cpos[b] - cpos[a]
                L = np.hypot(*d) or 1e-6
                need = (rad[a] + rad[b]) * 1.15
                if L < need:
                    push = d / L * (need - L) / 2
                    cpos[a] -= push
                    cpos[b] += push
                    moved = True
        if not moved:
            break
    pos = {}
    for c, m in members.items():
        sub = nx.Graph()
        sub.add_nodes_from(m)
        ms = set(m)
        for l in m:
            for t in nbr[l]:
                if t in ms:
                    sub.add_edge(l, t)
        if len(m) == 1:
            local = {m[0]: np.zeros(2)}
        else:
            linit = {l: (np.array(prev[l]) - init[c]) / max(rad[c], 1e-6) if l in prev else rnd.uniform(-1, 1, 2) for l in m}
            local = nx.spring_layout(sub, pos=linit, seed=7, iterations=80, k=1.6 / np.sqrt(len(m)))
            arr = np.array(list(local.values()))
            arr -= arr.mean(0)
            sc = np.abs(arr).max() or 1
            local = {l: (np.array(local[l]) - np.array(list(local.values())).mean(0)) / sc for l in m}
        for l in m:
            pos[l] = cpos[c] + local[l] * rad[c]
    o = pos[root].copy()
    allp = np.array([pos[l] - o for l in ids])
    R = np.percentile(np.sqrt((allp ** 2).sum(1)), 98) or 1
    return {l: (round(float((pos[l][0] - o[0]) / R), 4), round(float((pos[l][1] - o[1]) / R), 4)) for l in ids}


def build(accounts, repos, low):
    ids = list(accounts)
    out = {}
    nbr = defaultdict(set)
    edges = []
    for l, a in accounts.items():
        inside = []
        for f in a['follows']:
            t = low.get(f.lower())
            if t and t != l and t not in inside:
                inside.append(t)
        for t in inside:
            edges.append((l, t))
            nbr[l].add(t)
            nbr[t].add(l)
        outside = [f for f in a['follows'] if f.lower() not in low][:UNCHARTED]
        out[l] = dict({k: v for k, v in a.items() if k not in ('follows', 'top', 'own')},
                      follows=inside + outside, fi=0, top=[r['full'] for r in a['top']])
        if a['mode'] == 'starred':
            out[l]['own'] = [r['full'] for r in a.get('own', [])]
    for _, t in edges:
        out[t]['fi'] += 1
    # depth = hops from ROOT along follows inside the galaxy
    depth = {ROOT: 0}
    dq = deque([ROOT])
    while dq:
        l = dq.popleft()
        for t in out[l]['follows']:
            if t in out and t not in depth:
                depth[t] = depth[l] + 1
                dq.append(t)
    comm = communities(ids, nbr)
    print('laying out %d systems, %d links, %d communities' % (len(ids), len(edges), len(set(comm.values()))), flush=True)
    pos = layout(ids, edges, comm, ROOT, PREV, nbr)
    for l in ids:
        o = out[l]
        o['depth'] = depth.get(l, 9)
        o['c'] = comm[l]
        o['x'], o['y'] = pos[l]
        PREV[l] = pos[l]
    print('%d repos, %d accounts' % (len(repos), len(out)), flush=True)
    with open(OUT + '.tmp', 'w') as f:
        json.dump({'root': ROOT, 'built': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime()),
                   'accounts': out, 'repos': repos}, f, separators=(',', ':'))
    os.replace(OUT + '.tmp', OUT)


def main():
    global MAX_ACCOUNTS, PREV_N
    try:
        with open(OUT) as f:
            old = json.load(f)['accounts']
        PREV.update({l: (a['x'], a['y']) for l, a in old.items() if 'x' in a})
        PREV_N = len(old)
    except (OSError, ValueError, KeyError):
        pass
    if GROW:
        MAX_ACCOUNTS = PREV_N + GROW
        print('growing the galaxy to %d systems' % MAX_ACCOUNTS, flush=True)
    crawl()


if __name__ == '__main__':
    main()
