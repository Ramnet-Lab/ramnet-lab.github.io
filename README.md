# Ramnet Lab Orbits

My project portfolio as a black hole simulation. Each planet is a project, and its moons are the repo's branches.

Live: https://ramnet-lab.github.io/

- Drag empty space to pan, scroll to zoom, double-click empty space to orbit the camera.
- Drag a planet or ship to throw it; double-click one to lock it into orbit.
- The science deck below the sim zooms the system map to any project.

New public repos and branches are picked up from the GitHub API on page load.

Star Trek sound effects courtesy of [TrekCore.com](https://www.trekcore.com/audio/). Ships are fan homages; their designs and sounds belong to their owners.

## Orbital graph

A wormhole near the home system leads to a system of recently starred repos, and from there to the accounts Ramnet Lab follows. Each followed account has its own system: its ten most-starred starred repos as planets (branches as moons), and wormholes to the accounts it follows. The Galaxy chart in the science deck shows the whole charted graph; click a system to jump to it.

The graph is a snapshot in `graph.json`, built by hand so visitors make no extra GitHub API calls:

    GH_TOKEN=$(gh auth token) python3 tools/crawl.py

The galaxy also grows on its own: a launchd agent (`~/Library/LaunchAgents/io.github.ramnet-lab.galaxy.plist`) checks every 15 minutes and, unless a crawl is already running, starts `tools/grow.sh`. Each run charts 200 more accounts and publishes after every round of about 40, leaves 1,500 API calls an hour free for everything else. Log: `~/Library/Logs/ramnet-galaxy.log`. Stop it with `launchctl bootout gui/$(id -u)/io.github.ramnet-lab.galaxy`.

Systems beyond the snapshot are "uncharted" and load live from the GitHub API when entered.
