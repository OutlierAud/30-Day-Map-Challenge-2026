### 30 Day Map Challenge | Day 25
### Is this a map?

# Across the Mingsha Shan Dunes

Can the night sky work as a map? This short Blender animation starts low over the dunes south of Dunhuang, China. The camera tilts up to Polaris, turns west past Mintaka and Sirius, and picks up speed across the dunes toward Kashgar. After the camera stops, one question appears on screen.

**Is this a map?**

## Jump To

- [Dataset](#dataset)
- [Methodology & Tools](#methodology--tools)
- [Run this project](#run-this-project)
- [Key Insights](#key-insights)
- [Reflection](#reflection)
- [File Structure](#file-structure)
- [References](#references)

## Dataset

The terrain comes from **Copernicus GLO‑30**, a digital surface model with roughly 30 m resolution. The original OpenTopography crop covered **94.645°–94.695° E and 40.045°–40.080° N**. I added terrain from the public Copernicus GLO‑30 tile to the west so the longer Kashgar shot could continue over real dunes. [OpenTopography dataset](https://portal.opentopography.org/raster?opentopoID=OTSDEM.032021.4326.3) · [Public Copernicus tiles](https://registry.opendata.aws/copernicus-dem/)

The background reuses the night sky from my Magi animation. The three featured stars were placed separately in Blender. Their positions are an approximation for the shot, using Dunhuang as the viewpoint and catalog coordinates for Mintaka and Sirius. [Mintaka catalog entry](https://simbad.u-strasbg.fr/simbad/sim-id?Ident=mintaka) · [Sirius catalog entry](https://simbad.harvard.edu/simbad/sim-basic?Ident=Sirius)

## Methodology & Tools

**Tools** · Google Earth Pro, OpenTopography, QGIS, GDAL, and Blender 5.3

1. **Find the dunes.** I used Crescent Moon Spring as a landmark in satellite imagery, then picked a rectangle south of it for the opening shot.
2. **Prepare the terrain.** I downloaded a GeoTIFF, reprojected it to WGS 84 / UTM zone 46N, and used a multidirectional hillshade in QGIS to preview the ridges. I scaled the elevations to a 16-bit grayscale PNG for Blender.
3. **Build the flyover.** The heightmap displaces a subdivided plane. Low-angle light brings out the ridges, and thin animated sand sheets drift along the slopes. The western terrain extension gives the camera room to keep flying after the Kashgar caption appears.
4. **Turn up to the stars.** The sky image wraps around the scene so the background shifts as the camera turns. The camera pauses on Polaris, then on Mintaka and Sirius. The final question fades in after the westward run.

## Run this project

Open [the Blender source](day25_is_this_a_map-clean-sky.blend) in Blender 5.3. Keep the `data/` and `media/` folders beside it. The file opens at frame **548**, where you can check the skyline during the westward run.

- **Frame 1** starts the opening. Play forward to see the sand move during the camera hold.
- **Frame 397** shows the pause on Mintaka and Sirius.
- **Frame 442** starts the seven-second Kashgar run.
- **Frame 622** shows the fully visible closing question.

The scene runs for **27.9 seconds at 24 fps** and is configured for **1920 × 1080 H.264 MP4**. Use **Render → Render Animation** to export a fresh copy. The [final 32-second video](media/to_kashgar.mp4) includes audio. See the [video thumbnail](media/to_kashgar_thumb.jpg).

## Key Insights

Polaris gives the viewer north. Mintaka sits close to the celestial equator and sets near due west. Sirius, the brightest star in the night sky, gives the viewer an easy point to pick out. Together, the stars give the camera turn a sense of direction.

The terrain and the sky do different jobs. The ridges show where the camera is moving, while the stars give that motion a direction.

## Reflection

The first dust test looked like a floating puff. Thin sheets moving sideways along the dunes worked better because the sand texture remained visible through them. Wrapping the sky around the scene also made a difference. Once the background moved with the camera turn, the stars felt like places the camera was finding.

## File Structure

```text
day25_is_this_a_map/
├── README.md
├── day25_is_this_a_map-clean-sky.blend
├── data/
│   ├── mingsha_shan.tif
│   └── mingsha_west_extension_utm.tif
└── media/
    ├── mingsha_shan_heightmap.png
    ├── mingsha_night_sky.png
    ├── to_kashgar.mp4
    └── to_kashgar_thumb.jpg
```

## References

- [30 Day Map Challenge](https://30daymapchallenge.com/)
- [Copernicus Digital Elevation Model, dataset DOI](https://doi.org/10.5069/G9028PQB)
- [QGIS documentation](https://docs.qgis.org/)
- [Blender documentation](https://docs.blender.org/manual/en/5.3/)

Copernicus DEM © DLR e.V. 2010–2014 and © Airbus Defence and Space GmbH 2014–2018, provided under COPERNICUS by the European Union and ESA. Original crop distributed by OpenTopography.
