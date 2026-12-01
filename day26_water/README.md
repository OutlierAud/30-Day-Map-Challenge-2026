### 30 Day Map Challenge | Day 26
### 26 November 2026 | Water

## Jump To

- [Dataset](#dataset)
- [Methodology & Tools](#methodology--tools)
- [Run this project](#run-this-project)
- [Key Insights](#key-insights)
- [Reflection](#reflection)
- [File Structure](#file-structure)
- [References](#references)

# Water Dance: The Invisible Rhythm
### The Moon is the choreographer. The ocean, its dancers.

How can the tide be rising in one part of the sea while falling elsewhere? The [animation](media/water_dance.mp4) follows the principal lunar tide (M₂) across the North Sea and English Channel, showing what’s happening at each location at the same instant.

The Moon’s gravity drives this roughly 12-hour-and-25-minute cycle. The Atlantic tidal wave enters the North Sea mainly from the north, with a second wave coming through the English Channel. Water depth affects how fast the waves travel. The shape of the coast, Earth’s rotation, and the overlap of the waves affect when the water peaks and how far it rises. That’s how one place can be near its M₂ crest while another is near its trough. [North Sea tidal range study](https://pmc.ncbi.nlm.nih.gov/articles/PMC8609435/) · [Regional tidal modelling study](https://www.mdpi.com/2077-1312/9/1/58)

In the map, **phase** tells us where each location is in the cycle, and **amplitude** tells us how far M₂ takes the water above or below the midpoint of that cycle.

## Dataset

### Data Sources

**1. North West European Shelf Atlas of Tides — recommended starting point**

The National Oceanography Centre and Met Office publish gridded harmonic constants derived from the regional NEMO AMM7 model. The tide-only run supplies M₂ sea-surface elevation amplitude and phase on a grid with approximately 7 km spacing. The 209.8 MB NetCDF contains multiple constituents. Select M₂ by name when opening it in Python. Zenodo labels the record open access. Confirm the reuse licence before publishing derived data. [Zenodo dataset and file listing](https://zenodo.org/records/13882297) · [NOC atlas documentation](https://nora.nerc.ac.uk/id/eprint/538262/)

- File — [gridded_constituents_tideonly.nc](https://zenodo.org/records/13882297/files/gridded_constituents_tideonly.nc?download=1)
- Version — v1, published 2 October 2024
- Published MD5 — `34782a18938f4d05131921577c78aad7`
- Reference map — [Published M₂ tide-only amplitude and phase map](https://zenodo.org/records/13882297/files/cotidal_tideonly_M2_NWES.png)

**2. HAMTIDE11a — comparison source**

The University of Hamburg offers unrestricted access to a global 0.125° ocean tide grid. The standalone `m2.hamtide11a.nc` contains elevation amplitude, phase and complex components. THREDDS offers full-file download and geographic subsetting. [Model documentation](https://www.cen.uni-hamburg.de/en/icdc/data/ocean/hamtide.html) · [M₂ file and access options](https://icdc.cen.uni-hamburg.de/thredds/catalog/ftpthredds/hamtide/catalog.html?dataset=ftpthreddsscan/hamtide/m2.hamtide11a.nc)

**3. FES2022b — finer grid option**

CNES and AVISO distribute ocean tide elevation amplitude and phase on a global 1/30° grid via authenticated access. For this project, the relevant product is the non-extrapolated ocean elevation grid for M₂, which preserves the model's coastal coverage. [AVISO product and access information](https://www.aviso.altimetry.fr/en/data/data-access/index.php?L=1&id=1279)

### Data Considerations

- **Amplitude** is the height of the M₂ crest above the zero of that component. **Phase lag** controls when the crest arrives relative to a shared astronomical reference. Two locations with a 180° phase difference reach an M₂ crest and trough simultaneously. One M₂ cycle lasts about 12 hours and 25 minutes. [NOC atlas documentation](https://nora.nerc.ac.uk/id/eprint/538262/)
- The atlas contains model-derived harmonic constants. The 7 km grid represents shelf-scale patterns and has limited detail in estuaries and along complex shorelines. Inspect the model's wet cells before choosing a crop or sampling locations. [NOC atlas documentation](https://nora.nerc.ac.uk/id/eprint/538262/)

## Methodology & Tools

The source download matches the publisher's MD5 checksum. The NetCDF header confirms that it contains 115 constituents, with amplitude in metres and phase lag in degrees. The reuse licence still needs verification.

1. Open the source in Jupyter and check the constituent names, coordinates, units and missing-value encoding.
2. Select M₂ and explore how amplitude and phase vary between wet cells in the Channel and North Sea.
3. Reconstruct one idealized M₂ cycle and compare selected points at the same instant. Check the reconstructed cycle and compare the amplitude pattern with the published M₂ map.

## Run this project

Use Python 3.14 with a Jupyter kernel, xarray and the NetCDF4 reader. NumPy computes the tide cycle and Matplotlib plots the checks.

```sh
uv pip install ipykernel xarray netcdf4 numpy matplotlib
```

Download [the tide-only NetCDF](https://zenodo.org/records/13882297/files/gridded_constituents_tideonly.nc?download=1) into the `data/` folder. Open [the exploration notebook](01_explore_m2.ipynb) with this day as its working directory. Run the cells in order to inspect the model grid, reconstruct one M₂ cycle and check the results.

### Render the animation

The [editable HTML](water-dance-final-film.html) includes the prepared tidal grid, projected terrain and D3 code. Open it in Chrome to preview the animation. Rendering the video uses Node.js, Chrome and FFmpeg. From this folder, run:

```sh
node render-water-dance-final-film.mjs --preview
node render-water-dance-final-film.mjs
```

The first command checks the loop and saves two 1080p stills. The second writes the 20-second MP4 to `renders/water-dance.mp4`. Set `CHROME_BIN` or `FFMPEG_BIN` if the executables are installed elsewhere. Set `WATER_DANCE_OUTPUT_DIR` to write the video, stills and temporary Chrome profile to another folder. The notebook uses the original NetCDF for the analysis, while the renderer uses the prepared data in the HTML.

## Key Insights

- At **3.56 hours** into the idealised cycle, the North Sea example is at its crest (**+1.23 m**) while the English Channel example is near its trough (**−1.23 m**). Their phase lags differ by **168.6°**, close to half a cycle.
- Across the **18,426** water cells in the study area, modelled M₂ amplitudes range from **0.003 m to 4.207 m**. The median was **2.42 m** in the sampled western Channel area and **0.10 m** in the sampled central North Sea area.

## Reflection

Putting both locations on the same clock made the difference in timing visible. The two curves have nearly the same height but peak hours apart. The animation isolates the principal lunar component. Predicting water levels for a particular place and date would also require other tidal constituents, astronomical timing and a local reference level.

## File Structure

```text
day26_water/
├── README.md
├── 01_explore_m2.ipynb
├── render-water-dance-final-film.mjs
├── water-dance-final-film.html
├── data/
│   └── gridded_constituents_tideonly.nc  # Download for the notebook
└── media/
    └── water_dance.mp4
```

## References

- [Williams, O’Neill and Saulter (2024) — Atlas of Tides, North West European Shelf](https://doi.org/10.5281/zenodo.13882297)
- [University of Hamburg — HAMTIDE](https://www.cen.uni-hamburg.de/en/icdc/data/ocean/hamtide.html)
- [AVISO — FES2022](https://www.aviso.altimetry.fr/en/data/data-access/index.php?L=1&id=1279)
