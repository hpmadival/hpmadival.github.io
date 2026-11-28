# Hydro Tools website

A home page for all my hydrology apps, plus a robot that keeps the Streamlit apps awake.

## What is in this folder

- `index.html` is the home page. The lists of apps and tools sit near the bottom, between "EDIT YOUR APPS HERE" and "END OF EDIT AREA".
- `tools/` holds the ten quick tools and the Virtual Hydraulics Lab (`virtual-lab.html`). They run in the visitor's browser, so they never sleep.
- `assets/` holds the shared style (`site.css`), chart helpers (`common.js`), monthly rainfall values (`rain-normals.js`) and the Leaflet map library.
- `keep-awake.py` and `.github/workflows/keep-awake.yml` are the keep-awake robot.
- `apps.txt` lists the Streamlit app links the robot should visit.

## Put the website online (one time)

1. On GitHub, make a new public repository called `hpmadival.github.io`.
2. Upload everything in this folder, including the hidden `.github` folder. If the upload page skips it, create the file `.github/workflows/keep-awake.yml` by hand with "Add file", then "Create new file", and paste the contents in.
3. Open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute or two the site is live at https://hpmadival.github.io

## Add or update an app

1. Open `index.html` on GitHub and click the pencil icon.
2. In the edit area, paste the app's link inside the quotes after `url:`, and change `status` if needed.
3. If it is a Streamlit app, also add its link as a new line in `apps.txt`.
4. Commit. The website updates itself in a minute or two.

## Check that the robot works

Open the Actions tab, click "Keep apps awake", then "Run workflow". After a few minutes it should show a green tick. Click into the run to see which apps were awake and which it woke up.
