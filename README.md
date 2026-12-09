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

### How clusters form and spread

- Clusters are Louvain communities of the follow graph. Any cluster over 40 developers is split again; any under 3 joins the cluster it shares the most follows with.
- A cluster's hub is its member with the most followers inside the galaxy. The hub sits in the middle and members spiral out in sunflower order, best connected first.
- The galaxy is a spiral. The most-followed developer is the core and their cluster fills the bulge. Every other cluster takes a run of one of four arms: the clusters most linked to what is already placed sit nearest the core, and each goes on the arm with the fewest systems so far, so arms stay even. A cluster's hub sits in the middle of its run.
- Each system's spread across the arm and the disc's thickness comes from a fixed per-developer offset, so systems keep their place as the galaxy grows. The disc is drawn tilted, like a galaxy seen at an angle.
- The map is rendered with three.js (WebGL) with bloom, so it stays smooth at tens of thousands of systems. It is static: no rotation. Links between mutual followers show faintly; hover or select a system to see all its links.

### Black hole rendering

Black-hole systems show a spinning (Kerr) black hole with spin a = 0.9, computed from general relativity:

- **Light paths:** once per page load, about a million light rays are traced backwards from a distant camera through Kerr-Schild coordinates. Each ray integrates the exact null-geodesic Hamiltonian with adaptive RK4 on the GPU (about 0.7 s, spread over a few frames). Each ray records where it ends: captured by the horizon, escaped to the sky, or crossing the disk up to three times. The crossings give the direct image, the far side lensed over the hole, and the photon-ring image. The map is spaced most densely near the shadow.
- **Disk physics:** the disk runs from the innermost stable circular orbit (2.32 M for this spin) outwards. It uses the Page-Thorne flux for a thin Kerr disk and blackbody colour. Redshift is exact for gas on circular Kerr orbits, g = 1 / (u^t (1 − Ω L_z)), which covers gravitational redshift, Doppler shift and frame dragging together. Brightness scales as g⁴, so the approaching side outshines the receding side many times over.
- **What falls out:** the D-shaped, off-centre shadow, the thin photon ring, the far side of the disk arching over the top, the lensed star field and the Einstein ring all come from the ray tracing, not from drawing.
- **Each frame:** only the lookups and lighting are redone, with four map samples blended per pixel. The disk's turbulence shears with each radius's orbital speed.
- **Fallback:** without float render targets, a live Schwarzschild (non-spinning) ray tracer is used instead.

### 3D view

On browsers with WebGPU, the top section shows [Ramnets Universe](https://github.com/ghzgod/ramnets-universe) by ghzgod: the same projects as planets around a Kerr black hole you can fly through. `universe/` holds our build of his repo, shown in an iframe (an embedded page) that covers only the top section, so its keys, pointer and sound stay inside that view.

- **When it shows:** after Engage, at home only. Phones, reduced-motion settings and browsers without WebGPU start on the 2D view. The 2D view / 3D view button switches, and the choice is remembered.
- **The 2D sim** pauses while the 3D view shows, and resumes when you switch back or travel to another system.
- **Scrolling:** with a mouse, the wheel scrolls the page straight through the view. The embedded app leaves the wheel alone, except while the pointer is locked for flying, over its galaxy chart, or over a cockpit screen that scrolls. On touch screens a swipe belongs to the view, so until you tap it a clear layer on top lets swipes scroll the page; touching the page outside the view brings the layer back.
- **Quiet start:** the embedded app starts with its key legend hidden (K shows it) and its music off (its Sound panel turns it on).
- **Cards:** picking a planet in the 3D view opens its card here: the usual card for a project in the station list, or a plain one from its GitHub data for the rest (older repos, forks, this site). The app's own card stays hidden. Picking a station selects that planet in the 3D view.
- **Paused when unseen:** browsers stop drawing hidden frames only when they come from another site. So the page sends `ramnet:pause` whenever the 3D view can't be seen (2D view, another system, a jump, or the top section scrolled away) and `ramnet:resume` when it can. A pause stops its frame loop, sound and music.
- **Messages:** the page talks to the `?embed=1` mode with `postMessage`. It sends `ramnet:pause`, `ramnet:resume`, and `ramnet:select {repo}` when you pick a station or the view appears. It listens for `ramnet:ready` (first frame shown, so the view fades in), `ramnet:nogpu` (falls back to 2D) and `ramnet:selected {repo, card}` (a planet picked there; `card` holds its description, language, fork flag and branches). If `ramnet:ready` never comes, the view fades in 20 s after the iframe loads.
- **Boost:** our build caps the afterburner (Shift, or the touch Boost button) at 0.4c, twice the cruise speed, and it builds up over about half a second. The original went to 99.9% of light speed in 0.3 s: the sky collapsed into a dot and the ship fell into the black hole half a second after the press. Full afterburner thrust stays close to the hole, where escaping needs it.
- **Build:** the source is the `ramnet-lab` branch of [Ramnet-Lab/ramnets-universe](https://github.com/Ramnet-Lab/ramnets-universe/tree/ramnet-lab), our fork of his repo: his commit `d4dffe4` plus the Boost cap and the embed mode. To update, build that branch with `npm ci` and `npx vite build`, replace `universe/` with `dist/`, and copy back `third_party/tidewater/LICENSE` (as `LICENSE-tidewater.txt`).
- **Credits and licences:** the site itself shows no credits; they live here.
  - Music: "Immersed", "Mirage" and "Eternal Hope" by Kevin MacLeod ([incompetech.com](https://incompetech.com/music/royalty-free/music.html)), licensed under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Converted to 160 kbps MP3 with tags reduced to title and artist; the audio is not edited. Track pages: [Immersed](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600010), [Mirage](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100877), [Eternal Hope](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100238).
  - Engine: Tidewater, MIT licence, shipped as `universe/LICENSE-tidewater.txt`.
  - Fonts: Michroma (Vernon Adams), Barlow (Jeremy Tribby) and Martian Mono (Evil Martians), SIL Open Font License 1.1, shipped as `universe/fonts/OFL.txt`.
  - Star maps: [NASA SVS Deep Star Maps 2020](https://svs.gsfc.nasa.gov/4851) and the [Yale Bright Star Catalog](http://tdc-www.harvard.edu/catalogs/bsc5.html), 5th revised edition, both public domain.
