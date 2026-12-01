### 30 Day Map Challenge | Day 02
### 2 November 2026 | Lines: A Map Challenge Classic

## Jump To

- [Dataset](#dataset)
- [Methodology & Tools](#methodology--tools)
- [Run this project](#run-this-project)
- [Key Insights](#key-insights)
- [Reflection](#reflection)
- [File Structure](#file-structure)
- [References](#references)

# Singapore, Connected
### Picturing the city-state’s migrant origins and destinations

* Where do the largest migrant populations in Singapore come from?
* Where do the largest migrant populations originating from Singapore live?
* Which countries or areas appear among the top 10 in both directions?

The finished map shows Singapore’s top 10 migrant origins and top 10 migrant destinations using mid-2024 population estimates.

The lines represent relationships between origins and destinations, not actual travel routes. Where both directions involve the same country or area, the finished map uses separate curves to reduce overlap.

This project is an exploration of line mapping, spatial patterns, and cartographic design using Python and Kepler.gl.

## Dataset

### Data Sources

**1. United Nations — International Migrant Stock 2024**

Estimates of international migrant populations by origin and destination.

- Source: United Nations, Department of Economic and Social Affairs, Population Division
- Dataset: International Migrant Stock 2024, destination-and-origin workbook
- Worksheet: Table 1
- Local filename: `migrantstock_raw.xlsx`
- Geographic extent: Worldwide, with Singapore as the focal origin or destination
- Reference date: 1 July 2024
- Population measure: Estimated number of international migrants, both sexes combined
- Map selection: Top 10 origins of migrants living in Singapore and top 10 destinations of migrants originating from Singapore
- Dataset: https://www.un.org/development/desa/pd/content/international-migrant-stock

The original workbook is retained unchanged. Table 1 contains country/area pairs alongside regional and other aggregate records. The `Migrant notes` worksheet provides definitions and coverage notes.

**2. Natural Earth — Country Coordinates**

Representative locations were taken from the `LABEL_X` (longitude) and `LABEL_Y` (latitude) fields in Natural Earth’s 1:10m Admin 0 Countries dataset.

UN location codes were matched to Natural Earth’s `UN_A3` codes. Taiwan was explicitly matched to Natural Earth’s `TWN` record because its UN code was not available as a matching value in that source.

These coordinates anchor connections for display; they are not individual residential locations, movement endpoints, or calculated population centres. Natural Earth’s boundaries and names do not replace the UN dataset’s country/area definitions.

**3. World Basemap**

The map notebook uses Natural Earth country boundaries to build the dotted world basemap.

### Data Considerations

**Migrant Populations, Not Annual Flows**

Migrant stock measures the number of migrants living in a destination at a particular date. It does not measure how many people arrived or departed during 2024.

Connections towards and away from Singapore will therefore be labelled as migrant origins and destinations rather than annual inflows and outflows. Changes in migrant stock between dates should not be interpreted directly as migration flows. The data do not establish migration motives or intermediate countries of residence.

**Origin and Citizenship**

Origin is generally based on country of birth; citizenship is used where birthplace data are unavailable. Singapore’s destination records have data type `B`, indicating estimates based on the foreign-born population. Other destinations may use different definitions, as documented in the workbook notes.

Migrants originating from Singapore are not necessarily Singapore citizens. Similarly, migrants living in Singapore are not necessarily foreign citizens. These figures are not presented as citizenship totals.

**Coverage and Comparability**

The top 10 lists were ranked independently. Both endpoint location codes were required to be below `900` to exclude World, regional aggregates, and development or income groups from country/area rankings.

World totals and six broad geographic regions were retained in the original `migration` DataFrame for summary analysis. These aggregates are excluded from the map connections.

Each connection’s percentage uses the corresponding World total as its denominator, not the combined top 10 population. Missing or suppressed values must not be treated as zero; none were found in the five selected analysis columns.

Asterisks were removed from processed display names, with the original names and notes retained in the raw workbook. Estimates may draw on different national sources and methods.

**Licensing and Attribution**

The workbook identifies its licence as Creative Commons Attribution 3.0 IGO (CC BY 3.0 IGO). Natural Earth data are in the public domain. The sources are credited below.

## Methodology & Tools

**Data processing:** Python (pandas), Jupyter notebook, openpyxl for Excel reading  
**Coordinate preparation:** Python and Natural Earth country label coordinates  
**Mapping:** Matplotlib, GeoPandas and Natural Earth, with a separate CSV for Kepler.gl

1. **Inspect the workbook:** List worksheets and identify Table 1 as the origin–destination table. Read the column headings from Excel row 11 using `header=10`.
2. **Select relevant columns:** Create a separate `migration` DataFrame containing destination, destination code, origin, origin code, and the both-sexes 2024 population estimate. Keep the original loaded DataFrame unchanged.
3. **Validate the data:** Check missing values, duplicate origin–destination pairs, numeric population values, and negative counts.
4. **Summarise the context:** Report Singapore’s World totals and broad regional breakdowns for both directions.
5. **Filter Singapore connections:** Keep records where Singapore is the origin or destination, then exclude aggregate codes from country/area rankings.
6. **Rank and calculate shares:** Select the 10 largest populations in each direction, add a direction field, and calculate each connection’s percentage of its corresponding World total.
7. **Prepare mapping data:** Remove asterisks from display names, export the processed CSV, and add origin and destination latitude/longitude columns using Natural Earth label points.
8. **Draw the connections.** Use yellow for origins and cyan for destinations, and label each direction with its own top 10 and percentages.
9. **Export the map.** The [finished graphic](singapore_migration_2024.png) puts the two ranked lists beside the world map.

The notebook documents the inspection, validation, filtering, ranking, and summary calculations. Coordinate enrichment was performed separately; the map-ready CSV is retained alongside the notebook’s processed output.

### Data Validation Summary

The selected analysis table contains **28,030 origin–destination records**, including aggregate records.

Validation identified:

- No missing values in the five selected analysis columns.
- No duplicate origin–destination code pairs.
- No non-numeric 2024 population values.
- No negative 2024 population values.
- Exactly 10 selected connections in each direction.
- Coordinates available for all 20 selected connections, with latitude and longitude within valid ranges.

Population counts, direction labels, and percentages were preserved during coordinate enrichment.

**Final mapping dataset: 20 connections.**

## Run this project

Use a Python 3.14 notebook kernel. The analysis reads the included Excel workbook with openpyxl. The map notebook uses NumPy, Matplotlib and GeoPandas and fetches Natural Earth boundaries online.

```sh
uv pip install ipykernel pandas openpyxl numpy matplotlib geopandas
```

Open [the analysis notebook](01_sg_migration_EDA.ipynb) first, then [the map notebook](02_migration_map.ipynb). To try the routes in Kepler.gl, load [the map-ready CSV](data/sg_migration_top10_2024_kepler.csv).

## Key Insights

The ranked connections describe where people were living in mid-2024.

| Measure | Migrants living in Singapore | Migrants originating from Singapore living abroad |
| --- | ---: | ---: |
| World total | 2,841,665 | 269,613 |
| Combined top 10 population | 2,709,692 | 256,315 |
| Top 10 share of corresponding World total | 95.36% | 95.07% |

- Malaysia ranks first in both directions. It accounts for **54.7%** of migrants living in Singapore (1,553,249 people) and **29.6%** of migrants from Singapore living abroad (79,926 people).
- The three largest origins, Malaysia, China and India, account for **86.7%** of Singapore’s migrant population. The three largest destinations, Malaysia, Australia and the United Kingdom, account for **71.9%** of migrants from Singapore living abroad.
- Seven countries or areas appear in both top 10 lists: **Malaysia, China, India, Australia, Hong Kong SAR, New Zealand, and Canada**.

The graphic’s “Migration Flows” subtitle refers to the direction of the connections. The values measure mid-2024 migrant stocks.

## Reflection

I wanted to see what changes when I turn the question around. Malaysia stays at the top, but the destinations are spread more evenly across the first few places.

## File Structure

- [Analysis notebook](01_sg_migration_EDA.ipynb)
- [Map notebook](02_migration_map.ipynb)
- [Ranked connections](data/sg_migration_top10_2024.csv) and [Kepler.gl-ready data](data/sg_migration_top10_2024_kepler.csv)
- [Finished map](singapore_migration_2024.png)

The repository uses a shared uv environment. Dependencies are recorded in the root `pyproject.toml` and `uv.lock`.

## References

### Data Sources

- [UN DESA — International Migrant Stock](https://www.un.org/development/desa/pd/content/international-migrant-stock)
- [Natural Earth — Admin 0 Countries](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-countries/)
- [Natural Earth — GeoJSON used for coordinate extraction](https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_10m_admin_0_countries.geojson)

### Data Definitions and Attribution

- United Nations Department of Economic and Social Affairs, Population Division (2024). *International Migrant Stock 2024*. Destination and origin, Table 1 and Migrant notes.
- [Creative Commons Attribution 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/)
- [Natural Earth — Public Domain Terms](https://www.naturalearthdata.com/about/terms-of-use/)
- Final basemap attribution to be added following map development.

### Tools and Challenge

- [30 Day Map Challenge](https://30daymapchallenge.com/)
- [Kepler.gl Documentation](https://docs.kepler.gl/)
- [pandas Documentation](https://pandas.pydata.org/docs/)
- [Jupyter Documentation](https://docs.jupyter.org/)
