### 30 Day Map Challenge | Day 18 | NULL

## Jump To

- [Dataset](#dataset)
- [Methodology & Tools](#methodology--tools)
- [Run this project](#run-this-project)
- [Key Insights](#key-insights)
- [Reflection](#reflection)
- [File Structure](#file-structure)
- [References](#references)

# Australia’s Unanswered Census Questions
### How do missing responses affect the analysis?

- Where were income, labour force status and language used at home most often marked *not stated*?
- How much does each calculated rate change when those records are excluded from the denominator?

Each topic has two maps. **Maroon** shows the share of eligible people whose answer was marked *not stated*. **Blue** shows the gap between the two rates, in percentage points. The numerator stays fixed.

For example, if 40 out of 100 eligible people reported earning at least $1,000 per week and 20 did not answer, the maroon map shows **20%** missing. The blue map shows **+10 percentage points** because 40 out of 80 stated responses is 50%, while 40 out of 100 eligible people is 40%.

## Dataset

### Data Sources

**1. Australian Bureau of Statistics (ABS) 2021 Census General Community Profile**

The R Markdown downloads the 41 MB Australia-wide DataPack to a temporary location and extracts three tables for Statistical Areas Level 2 (SA2s).

- **G17C** — Weekly personal income for people aged 15 and over.
- **G46B** — Labour force status for people aged 15 and over.
- **G13E** — Language used at home across all ages.

- [ABS Census DataPacks](https://www.abs.gov.au/census/find-census-data/datapacks)
- [Download the 2021 General Community Profile — Australia, SA2 (ZIP)](https://www.abs.gov.au/census/find-census-data/datapacks/download/2021_GCP_SA2_for_AUS_short-header.zip)

**2. Australian Statistical Geography Standard (ASGS), Edition 3**

The maps use simplified 2021 SA2 boundaries from the official ABS feature service. Census counts are joined to the boundaries using the 2021 SA2 code.

- [ABS digital boundary files and documentation](https://www.abs.gov.au/statistics/standards/australian-statistical-geography-standard-asgs/edition-3-july-2021-june-2026/access-and-downloads/digital-boundary-files)
- [ABS 2021 SA2 feature service used for the maps](https://geo.abs.gov.au/arcgis/rest/services/ASGS2021/SA2/FeatureServer/0)

**Attribution:** Source: Australian Bureau of Statistics, 2021 Census and ASGS Edition 3, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Calculations and maps are my own, derived from ABS data.

### Data Considerations

The ABS publishes *not stated* as a count. An R `NA` would mean the published count itself was unavailable. Confidentiality adjustments can cause differences between independently published counts. The report lists exclusions for missing input counts, fewer than 100 eligible people, and inconsistent counts or an unusable denominator. Each excluded area is counted once. Usable Census areas without a matching boundary are listed separately. Mapped areas without a usable rate appear in grey.
Of 2,472 SA2 rows per topic, 117 had fewer than 100 eligible people and 10 usable rows had no matching boundary, leaving 2,345 mapped.

## Methodology & Tools

**Tools** — R, R Markdown, sf, ggplot2 and jsonlite.

1. Check the Census income table, including its dimensions, SA2 codes and published counts.
2. Calculate the share earning at least $1,000 per week, the share employed among people aged 15 and over, and the share using a language other than English at home.
3. Calculate each share twice. Use all eligible people for the first rate and people with stated responses for the second rate. Find the difference within each SA2.
4. Join the results to SA2 boundaries and produce six maps in Australian Albers.

## Run this project

**R workflow.** Open [the R Markdown analysis](day18_australia_census_null.Rmd) in RStudio and choose **Knit**. It uses R, Pandoc and an internet connection to fetch the ABS data. In R, install the packages used by the report:

```r
install.packages(c("rmarkdown", "knitr", "sf", "ggplot2", "jsonlite", "scales"))
```

Knitting produces the HTML report, six [detailed PNG maps with city insets](media/), and the [combined LinkedIn JPG](media/day18_null_summary.jpg).

## Key Insights

**The percentage of missing responses alone tells us neither how much the reported rate will change in percentage points nor whether excluding those people is appropriate.**

Each topic maps 2,345 SA2s. Each mapped area has equal weight in the summaries.

| Topic | Median not stated | Median increase | 90th percentile increase |
| --- | ---: | ---: | ---: |
| Weekly personal income | 6.75% | 2.58 pp | 4.54 pp |
| Labour force status | 5.49% | 3.24 pp | 5.97 pp |
| Language used at home | 5.35% | 0.65 pp | 3.21 pp |

Income had a higher median missing-response share than employment (**6.75% vs 5.49%**). Employment had the larger median gap (**3.24 vs 2.58 percentage points**). The missing share alone does not determine the gap.


### Do the area rankings change?

| Topic | SA2s that changed quintile | Spearman rank correlation |
| --- | ---: | ---: |
| Income | 275 (11.7%) | 0.984 |
| Employment | 487 (20.8%) | 0.965 |
| Language | 88 (3.8%) | 0.998 |

A quintile is one fifth of the rankings. Most areas kept a similar position, but employment was the most sensitive. A high overall rank correlation can still hide large moves for individual areas. The rendered report names an SA2 with the largest rank shift for each topic and works through the employment example.

## Reflection

The maroon and blue maps can tell different stories because the gap depends on both the share of missing responses and how common the characteristic is among people who answered.

**Difference (percentage points) = missing-response share × rate among people with a recorded response.**

Use a decimal for the missing-response share and a percentage for the rate. With 20% missing, an among-respondents rate of 50% gives a 10 percentage-point gap (`0.20 × 50%`). With the same 20% missing and an among-respondents rate of 25%, the gap is 5 percentage points.

Choose the denominator based on who the rate should describe. If the question is about people who answered, use the stated-response rate. If the question is about everyone eligible, consider whether people who did not answer might differ from those who did. Even a small gap between the two rates leaves that question open.

### What could the rate be for everyone eligible?

The share recorded in the category is the lower bound given the published counts. The upper bound adds the missing response percentage, assuming all the people without an answer were in the category. If 40 of 100 eligible people were recorded in the category and 20 did not answer, the population rate could be anywhere from **40% to 60%**. The **50%** rate among the 80 who answered would also describe the full group if the 20 with missing answers had the same rate for that characteristic.

The width of the range equals the missing-response share in percentage points. The maroon map shows how wide the range is in each area. The blue map shows how much the calculated rate changes with a different denominator.

Large remote SA2s occupy more space on the national maps. Use the medians for a summary across areas and the city insets to see small urban SA2s.

## File Structure

- [R Markdown analysis](day18_australia_census_null.Rmd)
- [Detailed PNG maps](media/)
- [Rendered analysis](day18_australia_census_null.html)
- [Day 18 LinkedIn graphic — six maps](media/day18_null_summary.jpg)

## References

- [ABS Census DataPacks](https://www.abs.gov.au/census/find-census-data/datapacks)
- [30 Day Map Challenge 2026](https://30daymapchallenge.com/2026/)
