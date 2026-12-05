# 30 Day Map Challenge 2026

## Spatial Stories

The November 2026 [#30DayMapChallenge](https://30daymapchallenge.com/#2026-themes) gives me a good excuse to ask, “What else could I do with this data?”. Some days that means trying a new tool or technique. Other days, I start with the prompt and follow whatever makes me curious. I keep coming back to how people, other living things and the places they share shape one another. With a different theme every day, I get to play with all kinds of data and see what stories emerge when I approach the question from a different angle.

I started with koala sightings on the Gold Coast. Since then, the prompts have taken me across the world and into space. I've mapped migration in Singapore, land prices in Okinawa, typhoon tracks in the western North Pacific and the dunes of Mingsha Shan in the Gobi Desert. I've used satellite data to map light pollution from orbit, and I've even mapped a piece of music.

I’m still working my way through the 30 maps. I’ll share new ones here and on my GitHub Pages site as I finish them. Check back if you’re curious to see where the next prompts take me.

🌐 [Browse the map gallery Outlier Aud](https://outlieraud.github.io/post.html?cat=stories&id=30-day-map-challenge-2026).

## Contents

- [Why This Challenge?](#why-this-challenge)
- [Project Goals](#project-goals)
- [Repository Structure](#repository-structure)
- [Run a project](#run-a-project)
- [Challenge Progress Tracker](#challenge-progress-tracker)
- [Licence](#licence)

## Why This Challenge?

I chanced upon the November 2026 [#30DayMapChallenge](https://30daymapchallenge.com/#2026-themes) by chance and decided I'd have a go at some of the mapping themes. Coming from a creative multimedia background, I've always enjoyed finding visual ways to tell a story. What I like about working with data is that making the visual can help me find the story in the first place.

What will I see if I group survey records into hexagons? What can an animation show me that I might miss in a still image? The prompts give me a reason to try things out and see what happens.

## Project Goals

### Technical

- Strengthen my GIS and spatial analysis skills.
- Experiment with new tools and ways to analyse real-world data.
- Explore how choices about scale, grouping and representation shape what a map reveals.

### Creative

- Try visual approaches such as animation, sound mapping and interactive maps.
- Use visual design to make spatial patterns easier to see and interpret.
- Explore where data visualisation, storytelling and art meet.

## Repository Structure

Projects are organised by day, such as [Day 01 · Points](day01_points/) and [Day 20 · Hexagons](day20_hexagons/). Each folder holds the files for that project. Where available, the project README describes the data sources, tools and methods.

## Run a project

I use one shared uv-managed Python environment while working across the challenge. To run a project on its own, open that day's README for its packages, any data downloads, and the notebook, script or app to open.

For a Python project, start in the day folder and create a local environment. Python 3.14 is the version used by the shared environment.

```sh
uv venv --python 3.14
source .venv/bin/activate
```

On Windows PowerShell, activate it with `.\.venv\Scripts\Activate.ps1`. Run the install command from the day README in the same terminal. For notebooks, select that environment as the Python kernel and use the day folder as the working directory, unless the day README specifies a different folder.

If you’d like to explore the Census maps in R, open the R Markdown file in RStudio and click **Knit**. The [Day 18 README](day18_null_wip/README.md) has the setup steps.

## Challenge Progress Tracker

| Day | Theme | Study & Concept | Status |
| --- | --- | --- | --- |
| 01 | Points | Where can you spot wild koalas on the Gold Coast? | [Gold Coast Koala Sightings](day01_points/media/koala_sightings_gc.mov) |
| 02 | Lines | Singapore's largest migrant origins and destinations in the UN's mid-2024 estimates. | [Singapore, Connected](day02_lines/singapore_migration_2024.png) |
| 03 | Polygons | — | Pending |
| 04 | Clusters | — | Pending |
| 05 | Senses: Sight | A flight over satellite imagery shows where artificial light stands out at night. | [Trading Starlight for Streetlights](day05_sight/media/trading_starlight_for_streetlights.mp4) |
| 06 | Vintage | Re-creating late Edo period Japan on a map. | In progress |
| 07 | 10 minute map | — | Pending |
| 08 | Utopia | — | Pending |
| 09 | Urban-rural | — | Pending |
| 10 | Prompting only | A map of the scalp showing the seven Norwood stages of male pattern hair loss. | [The Seven Stages of Hair Loss](day10_prompt_only/norwood-hair-loss-web-1180.png) |
| 11 | Senses: Sound | Drum hits and birdsong build up on a map of sound over time. | [Jungle Beats](day11_sound/jungle_beats_sound_map.mp4) |
| 12 | Power | — | Pending |
| 13 | Interactions | Western North Pacific typhoon tracks and sea surface temperatures along their paths. | [Typhoon Tracks and Ocean Temperatures](https://wnptyphoonsst.netlify.app/) |
| 14 | Borgesian map | — | Pending |
| 15 | Inside out | A two-sided map comparing population and residential land price changes across Okinawa's main island. | [The Price of Space](https://okinawapriceofspace.netlify.app/) |
| 16 | Collaborative map | — | Pending |
| 17 | Light & dark | How much of the world's coastline can we see by lighthouse alone? | [Where the Land Ends](day17_lightdark/day17_lightdark.mp4) |
| 18 | NULL | What changes when we calculate Census rates using only the people who answered? | [Australia’s Unanswered Census Questions](day18_null_wip/) |
| 19 | Senses: Smell | — | Pending |
| 20 | Hexagons | Comparing where surveys detected the Okinawa Rail in 2007 and 2024. | [The Yanbaru Kuina Makes a Comeback](day20_hexagons/) |
| 21 | OpenStreetMap | — | Pending |
| 22 | Projections | — | Pending |
| 23 | Senses: Taste | — | Pending |
| 24 | Network | — | Pending |
| 25 | Is this a map? | A Blender flyover uses stars to orient a flight over the dunes near Dunhuang. | [Across the Mingsha Shan Dunes](day25_is_this_a_map/) |
| 26 | Water | One lunar tide cycle plays out across the North Sea and English Channel. | [Water Dance](day26_water/media/water_dance.mp4) |
| 27 | New tool | — | Pending |
| 28 | Senses: Feeling | — | Pending |
| 29 | Raster | — | Pending |
| 30 | Pen & paper | A hand-drawn map of how Earth’s magnetic field can help birds and salmon find their way. | [The Sixth Sense](day30_pen_paper/) |

## Licence

Unless otherwise stated, all original content in this repository is released under the MIT Licence.

Source datasets remain subject to their respective licences and terms of use.
