# Ramnet Lab Orbits

My project portfolio as a black hole simulation. Each planet is a project, and its moons are the repo's branches.

Live: https://ramnet-lab.github.io/

- The top section is a 3D view you can fly around from a ship's cockpit (see "3D view" below). Pick a planet from the cockpit's list to read its card.
- The science deck below it zooms the system map to any project.

New public repos and branches are picked up from the GitHub API on page load.

## Orbital graph

The Galaxy chart in the science deck shows the charted graph of accounts around Ramnet Lab: the accounts it follows, the accounts they follow, and so on. Click a system and press Jump to fly there in the 3D view; the Home button in the top section flies back.

The graph is a snapshot in `graph.json`, built by hand so visitors make no extra GitHub API calls:

    GH_TOKEN=$(gh auth token) python3 tools/crawl.py

The galaxy also grows on its own: a launchd agent (`~/Library/LaunchAgents/io.github.ramnet-lab.galaxy.plist`) checks every 15 minutes and, unless a crawl is already running, starts `tools/grow.sh`. Each run charts 200 more accounts and publishes after every round of about 40, leaves 1,500 API calls an hour free for everything else. Log: `~/Library/Logs/ramnet-galaxy.log`. Stop it with `launchctl bootout gui/$(id -u)/io.github.ramnet-lab.galaxy`.

### How clusters form and spread

- Clusters are Louvain communities of the follow graph. Any cluster over 40 developers is split again; any under 3 joins the cluster it shares the most follows with.
- A cluster's hub is its member with the most followers inside the galaxy. The hub sits in the middle and members spiral out in sunflower order, best connected first.
- The galaxy is a spiral. The most-followed developer is the core and their cluster fills the bulge. Every other cluster takes a run of one of four arms: the clusters most linked to what is already placed sit nearest the core, and each goes on the arm with the fewest systems so far, so arms stay even. A cluster's hub sits in the middle of its run.
- Each system's spread across the arm and the disc's thickness comes from a fixed per-developer offset, so systems keep their place as the galaxy grows. The disc is drawn tilted, like a galaxy seen at an angle.
- The map is rendered with three.js (WebGL) with bloom, so it stays smooth at tens of thousands of systems. It is static: no rotation. Links between mutual followers show faintly; hover or select a system to see all its links.

### 3D view

The top section shows [Ramnets Universe](https://github.com/ghzgod/ramnets-universe) by ghzgod: the same projects as planets around a Kerr black hole you can fly through. `universe/` holds our build of his repo, shown in an iframe (an embedded page) that covers only the top section, so its keys, pointer and sound stay inside that view. The page itself makes no sound.

- **When it shows:** it opens in cockpit mode (`mode=cockpit`), seen from the ship's cockpit. It starts loading as soon as the page does, hidden behind the Engage gate and held paused, so it is usually ready by the time you press Engage. Engage reveals it (it fades in once its first frame is drawn, or 20 s after it loads if that signal never comes); until then the top section says it is loading. Browsers without WebGPU get a short note there instead; the science deck still works.
- **Opening scene:** every visit starts far out from the Ramnet Lab black hole, beside a ringed gas giant, drifting into a wormhole whose dive carries you into the home system. The app starts it on the first `ramnet:resume` after Engage. While it plays, the page's title, buttons and card step aside (on phones, where they sit below the view, they stay) and a Skip button shows; the app's own skip and Esc work too. Everything comes back when the opening ends. The app skips the opening under reduced motion and with `?prologue=0`. A build without the opening never announces it, so the page then hides nothing.
- **Travel:** the galaxy chart's Jump button flies the 3D view to that account's system through a wormhole, and the Home button flies back. The cards and stations are for the home system; while you visit another system, picking a planet there shows a plain card from its GitHub data.
- **Scrolling:** with a mouse, the wheel scrolls the page straight through the view. The embedded app leaves the wheel alone, except while the pointer is locked for flying, over its galaxy chart, or over a cockpit screen that scrolls. On touch screens a swipe belongs to the view, so until you tap it a clear layer on top lets swipes scroll the page; touching the page outside the view brings the layer back.
- **Music:** the embedded app plays its music by default. It starts after Engage and pauses whenever the top section scrolls off screen. If the browser blocks autoplay, one click in the view starts it. Its key legend starts hidden (K shows it). The music's CC BY 4.0 attribution is under Credits and licences below, and stays there for as long as the music ships.
- **Cards:** picking a planet in the 3D view (from the cockpit's planet list) opens its card here: the usual card for a project in the station list, or a plain one from its GitHub data for the rest (older repos, forks, this site). The app's own card stays hidden. Picking a station selects that planet in the 3D view.
- **Paused when unseen:** browsers stop drawing hidden frames only when they come from another site. So the page sends `ramnet:pause` whenever the top section is scrolled away and `ramnet:resume` when it is back. A pause stops its frame loop, sound and music.
- **Messages:** the page talks to the `?embed=1` mode with `postMessage`. It sends `ramnet:pause`, `ramnet:resume` (the first one after Engage starts the opening), `ramnet:select {repo}` when you pick a station or the view appears (held until the opening is over), `ramnet:travel {login}` to fly to an account's system, `ramnet:home` to fly back and `ramnet:skip` to end the opening (a Jump during the opening skips it first, then travels). It listens for `ramnet:ready` (first frame shown, so the view can fade in), `ramnet:nogpu` (shows the no-WebGPU note), `ramnet:selected {repo, card}` (a planet picked there; `card` holds its description, language, fork flag and branches), `ramnet:arrived {login}` (a trip finished; `login` is null at home) and `ramnet:prologue {phase}` (the opening: `start`, `dive`, then `done`, with `skipped: true` if it was skipped or is turned off). If `ramnet:ready` never comes, the view fades in 20 s after the iframe loads. If no `ramnet:prologue` comes within 2.5 s of the reveal, the page assumes there is no opening.
- **Boost:** our build caps the afterburner (Shift, or the touch Boost button) at 0.4c, twice the cruise speed, and it builds up over about half a second. The original went to 99.9% of light speed in 0.3 s: the sky collapsed into a dot and the ship fell into the black hole half a second after the press. Full afterburner thrust stays close to the hole, where escaping needs it.
- **Build:** the source is the `ramnet-lab` branch of [Ramnet-Lab/ramnets-universe](https://github.com/Ramnet-Lab/ramnets-universe/tree/ramnet-lab), our fork of his repo: his commit `d4dffe4` plus the Boost cap and the embed mode. To update, build that branch with `npm ci` and `npx vite build`, replace `universe/` with `dist/`, and copy back `third_party/tidewater/LICENSE` (as `LICENSE-tidewater.txt`).
- **Credits and licences:** the site itself shows no credits; they live here.
  - Music: "Immersed", "Mirage" and "Eternal Hope" by Kevin MacLeod ([incompetech.com](https://incompetech.com/music/royalty-free/music.html)), licensed under [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/). Converted to 160 kbps MP3 with tags reduced to title and artist; the audio is not edited. Track pages: [Immersed](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1600010), [Mirage](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100877), [Eternal Hope](https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100238).
  - Engine: Tidewater, MIT licence, shipped as `universe/LICENSE-tidewater.txt`.
  - Fonts: Michroma (Vernon Adams), Barlow (Jeremy Tribby) and Martian Mono (Evil Martians), SIL Open Font License 1.1, shipped as `universe/fonts/OFL.txt`.
  - Star maps: [NASA SVS Deep Star Maps 2020](https://svs.gsfc.nasa.gov/4851) and the [Yale Bright Star Catalog](http://tdc-www.harvard.edu/catalogs/bsc5.html), 5th revised edition, both public domain.
