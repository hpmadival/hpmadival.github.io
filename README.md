# Hydro Tools

**Free, fast tools for hydrology and water resources work in India.**

🌐 **Website: https://hpmadival.github.io**

Hydro Tools brings together web apps, quick calculators and a virtual hydraulics lab for students and researchers in hydrology and water resources engineering. Everything is free, uses open data, and needs no installation.

## Web apps

These are larger Streamlit apps that fetch and process data for you.

| App | What it does | Link |
|---|---|---|
| IMD Data Puller | Download IMD gridded rainfall and temperature for a point, an area or your own shapefile | [Open](https://imd-data-puller-app.streamlit.app/) · [Code](https://github.com/hpmadival/imd-data-puller) · [DOI](https://doi.org/10.5281/zenodo.24352511) |
| CAMELS-IND Explorer | Browse CAMELS-IND catchments on a map and plot their streamflow, weather and attributes | [Open](https://camels-ind-explorer.streamlit.app/) |
| SWAT Saathi | Prepare SWAT 2012 and SWAT+ inputs for India: weather, DEM, land use, soil and delineation | [Open](https://swat-saathi.streamlit.app/) |
| Know Your Catchment | Get the hydrology, weather, land use, soil, dams and crops of a catchment in one place | [Open](https://know-your-catchment.streamlit.app/) |
| HEC-HMS Input Builder | Build a ready HEC-HMS input folder from open data | Coming soon |

The web apps run on a free server that rests when nobody uses them. If you see a "waking up" screen, wait about 30 seconds.

## Quick tools

These run entirely in your browser. They open instantly, and your data never leaves your computer.

**For analysis**

- [Return Period and IDF](https://hpmadival.github.io/tools/return-period.html): fit Gumbel and GEV to annual maximum rainfall and build IDF curves
- [Flow Duration and Baseflow](https://hpmadival.github.io/tools/flow-duration.html): flow duration curve, Q50, Q90, Q95 and Lyne-Hollick baseflow separation
- [Unit Hydrograph Builder](https://hpmadival.github.io/tools/unit-hydrograph.html): SCS synthetic unit hydrograph
- [Quick Runoff Calculator](https://hpmadival.github.io/tools/runoff.html): SCS Curve Number runoff
- [Manning Channel Calculator](https://hpmadival.github.io/tools/channel.html): normal and critical depth, velocity and Froude number
- [Hydrology Unit Converter](https://hpmadival.github.io/tools/converter.html): MCM, TMC, cusec, cumec, MLD and flow to runoff depth

**For fun and learning**

- [Rooftop Rain Harvest](https://hpmadival.github.io/tools/rain-harvest.html): how much rain your roof can collect in a year
- [Guess the Monsoon](https://hpmadival.github.io/tools/guess-monsoon.html): guess the Indian city from its rainfall pattern
- [Hydrology Quiz for GATE](https://hpmadival.github.io/tools/gate-quiz.html): practice questions with explanations
- [Dam Explorer](https://hpmadival.github.io/tools/dam-explorer.html): major dams of India on a map, and you can add your own GeoJSON layers

## Virtual Hydraulics Lab

[Open the lab](https://hpmadival.github.io/tools/virtual-lab.html) to run five classic experiments on screen: Reynolds apparatus, flow over notches, venturimeter, hydraulic jump and Darcy permeameter. Move the sliders, watch the apparatus respond, and record readings in an observation table that you can copy into Excel.

## Please note

- The tools are for learning, quick checks and early-stage analysis. They are not a replacement for calibrated models or design codes.
- Monthly rainfall values in Rooftop Rain Harvest and Guess the Monsoon are rounded, approximate averages. Dam locations in Dam Explorer are approximate. For design work, use official IMD and India-WRIS data.
- Always check downloaded data against its original source before you rely on it.

## Citing

If a tool helps your thesis or paper, please cite it. Apps with a DOI show a "Cite" button on the website. For the others, you can cite this repository:

> Madival, H. P. (2026). Hydro Tools: free web tools for hydrology and water resources. https://github.com/hpmadival/hpmadival.github.io

## Feedback and bugs

Found a mistake, or have an idea for a new tool? Please [open an issue](https://github.com/hpmadival/hpmadival.github.io/issues).

## About

Made by Harshit Prakash Madival, M.Tech student in Water Resources Engineering and Management, Department of Water Resources and Ocean Engineering, NITK Surathkal.

## Notes for the maintainer

<details>
<summary>How the site and the keep-awake robot work</summary>

**Folder layout**

- `index.html` is the home page. The lists of apps and tools are in the "EDIT YOUR APPS HERE" section near the bottom.
- `tools/` holds the quick tools and the virtual lab.
- `assets/` holds the shared style (`site.css`), chart helpers (`common.js`), monthly rainfall values (`rain-normals.js`) and the Leaflet map library.
- `keep-awake.py`, `apps.txt` and `.github/workflows/keep-awake.yml` make up the keep-awake robot.

**Adding or updating an app**

1. In `index.html`, paste the app's link inside the quotes after `url:` and set its `status`.
2. If it is a Streamlit app, also add its link as a new line in `apps.txt`.
3. Commit. GitHub Pages updates the site in a minute or two.

**Keep-awake robot**

Free Streamlit apps go to sleep after about 12 hours without visitors. Every 5 hours, a GitHub Actions job opens each link in `apps.txt` in a hidden browser and clicks the wake-up button if an app is asleep. Because this repository is public, GitHub Actions minutes are free. To test it, open the Actions tab, choose "Keep apps awake" and click "Run workflow". If a run fails, GitHub sends an email, which usually means one of the apps has an error.

</details>

## Licence

The code in this repository is released under the [MIT Licence](LICENSE). Data shown by the tools belongs to its original providers (IMD, CAMELS-IND, NASA POWER, OpenStreetMap and others).
