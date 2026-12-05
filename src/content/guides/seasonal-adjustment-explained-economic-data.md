---
title: "Seasonal adjustment explained: what it removes from data"
description: "What does seasonal adjustment do? It strips recurring within-year patterns from data so trends are easier to read. BLS CPI adjusted vs unadjusted, Oct 2026."
question: "What does seasonal adjustment do?"
answer: "Seasonal adjustment removes the recurring within-year patterns from an economic time series so the underlying trend is easier to read. BLS computes CPI seasonal factors with X-13ARIMA-SEATS software. The seasonally adjusted all-items CPI-U index was 337.476 in October 2026, against 337.511 unadjusted, per BLS data extracted on 2026-12-05."
type: comparison
datePublished: 2026-12-05
updated: 2026-12-05
data_asof: "2026-12-05 (BLS series extracted 2026-12-05; latest value October 2026)"
indicators: []
related: [how-cpi-is-calculated, reading-a-cpi-release, data-revisions-explained]
sources:
  - { name: "U.S. BLS: CPI seasonal adjustment home page (last modified 2026-11-10)", url: "https://www.bls.gov/cpi/seasonal-adjustment/home.htm" }
  - { name: "U.S. BLS: Seasonal adjustment methodology (last modified 2026-02-13)", url: "https://www.bls.gov/cpi/seasonal-adjustment/methodology.htm" }
  - { name: "U.S. BLS: Handbook of Methods, CPI calculation of seasonally adjusted indexes", url: "https://www.bls.gov/opub/hom/cpi/calculation.htm" }
  - { name: "U.S. BLS: CPI-U all items, seasonally adjusted, series CUSR0000SA0", url: "https://data.bls.gov/timeseries/CUSR0000SA0" }
  - { name: "U.S. BLS: CPI-U all items, not seasonally adjusted, series CUUR0000SA0", url: "https://data.bls.gov/timeseries/CUUR0000SA0" }
  - { name: "U.S. Census Bureau: X-13ARIMA-SEATS seasonal adjustment software (last revised 2025-07-01)", url: "https://www.census.gov/data/software/x13as.html" }
  - { name: "U.S. BLS: JOLTS Frequently Asked Questions (last modified 2024-12-04)", url: "https://www.bls.gov/jlt/jltfaq.htm" }
faq:
  - { q: "Which CPI series is seasonally adjusted?", a: "Series CUSR0000SA0 is the seasonally adjusted all-items CPI-U, and CUUR0000SA0 is the not seasonally adjusted version, as the BLS series pages show on data extracted 2026-12-05." }
  - { q: "Who develops the X-13ARIMA-SEATS software?", a: "The U.S. Census Bureau produces, distributes and maintains X-13ARIMA-SEATS, according to its Census Bureau software page. The SEATS component was originally developed at the Bank of Spain." }
  - { q: "Are seasonally adjusted figures final when first published?", a: "Not necessarily. BLS recalculates seasonal factors each year, and that recalculation can change recently published seasonally adjusted CPI figures, per the BLS seasonal adjustment page." }
---

## At a glance

- Seasonally adjusted CPI-U, all items, October 2026: 337.476 (index, 1982-84=100), per the [BLS series CUSR0000SA0](https://data.bls.gov/timeseries/CUSR0000SA0), extracted 2026-12-05.
- Not seasonally adjusted CPI-U, all items, October 2026: 337.511 (same base), per the [BLS series CUUR0000SA0](https://data.bls.gov/timeseries/CUUR0000SA0), extracted 2026-12-05.
- Change from September to October 2026: +0.35% adjusted and +0.17% unadjusted, computed from the BLS values above using (current month / prior month − 1).
- Updated seasonal factors: the [BLS CPI seasonal adjustment page](https://www.bls.gov/cpi/seasonal-adjustment/home.htm), last modified 2026-11-10, lists 2027-02-11 as the date they are introduced.
- Software: X-13ARIMA-SEATS, produced and maintained by the U.S. Census Bureau, per the [Census Bureau software page](https://www.census.gov/data/software/x13as.html), last revised 2025-07-01.

<figure class="nw-chart"><img src="/images/guides/seasonal-adjustment-explained-economic-data.svg" width="720" height="420" alt="CPI-U all items, seasonally adjusted, Mar to Oct 2026" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: U.S. Bureau of Labor Statistics, CPI-U series CUSR0000SA0 (data.bls.gov), extracted 2026-12-05, 2026-12-05</figcaption></figure>

## What does seasonal adjustment remove from data?

Seasonal adjustment is a statistical method that removes regular movements within the year from an economic time series, so its underlying trend is easier to read, according to the [BLS seasonal adjustment methodology page](https://www.bls.gov/cpi/seasonal-adjustment/methodology.htm). The recurring effects it targets are tied to the calendar and to practices within each year. The BLS names climatic conditions, model changeovers and vacation practices, plus calendar effects such as the number of trading days in a month and the timing of moving holidays.

Seasonal patterns mix with growth, cyclical movement and random irregularity, which makes them hard to estimate exactly. The BLS also notes that the seasonal, trend-cycle and irregular parts are not directly observed, so the estimates carry error. Removing the recurring effects lets analysts assess a series more carefully.

## How is seasonal adjustment calculated?

The BLS methodology page does not give a formula for seasonal factors; it traces the methods in the order they were adopted. The main stages are:

1. Early approaches in the first half of the 20th century, including judgment-based curve smoothing and regression.
2. Ratio-to-moving-average in the 1950s, the Census Bureau's computer-based approach applied uniformly across many series.
3. X-11, a Census Bureau method introduced in 1967.
4. X-11 ARIMA, adopted by BLS in 1980, which adds ARIMA forecasting to extend the series at its ends and so reduces revisions to recent factors.
5. X-12 ARIMA, adopted by BLS in June 1996, with tools for special effects such as survey-interval and moving-holiday effects.

For the CPI today, the [BLS Handbook of Methods](https://www.bls.gov/opub/hom/cpi/calculation.htm) says the seasonal factors come from X-13ARIMA-SEATS. The [CPI calculation method](/guides/how-cpi-is-calculated/) guide covers the unadjusted index that these factors start from.

## How do adjusted and unadjusted CPI compare in 2026?

The BLS publishes the all-items CPI-U in both versions. The table lists the latest eight monthly values on the two series pages, March to October 2026.

| Month (2026) | Seasonally adjusted (index, 1982-84=100) | Not seasonally adjusted (index, 1982-84=100) | Not adjusted minus adjusted (index points) |
|---|---|---|---|
| Mar | 330.293 | 330.213 | -0.080 |
| Apr | 332.407 | 333.020 | +0.613 |
| May | 333.979 | 335.123 | +1.144 |
| Jun | 332.568 | 333.952 | +1.384 |
| Jul | 332.813 | 333.918 | +1.105 |
| Aug | 334.131 | 334.980 | +0.849 |
| Sep | 336.298 | 336.940 | +0.642 |
| Oct | 337.476 | 337.511 | +0.035 |

Source: BLS series CUSR0000SA0 and CUUR0000SA0, extracted 2026-12-05. The last column is unadjusted minus adjusted, in index points.

From September to October 2026, the adjusted index rose 0.35% (337.476 / 336.298 − 1), while the unadjusted index rose 0.17% (337.511 / 336.940 − 1). The unadjusted index sat above the adjusted index in every month except March, and the gap was largest in June at 1.384 points. The gap was smallest in absolute terms in October, at 0.035 points, as the [CPI reading guide](/guides/reading-a-cpi-release/) explains for the release tables.

## How often are seasonal factors updated?

The BLS CPI page says seasonal factors are updated annually, with the January data released in February. The factors reflect the previous calendar year's price movements, and factors from the past year are used for the current year starting with the January CPI release.

Each February, BLS recalculates and republishes seasonally adjusted indexes for the previous five years. The previous revision covered January 2021 through December 2025 and was released 2026-02-13, according to the [BLS seasonal adjustment page](https://www.bls.gov/cpi/seasonal-adjustment/home.htm). The page lists recalculated indexes and factors for January 2022 through December 2026 for the 2027-02-11 introduction.

## Is every CPI series seasonally adjusted?

No. BLS adjusts a CPI series only if it meets statistical criteria and there is an economic reason to expect seasonality, per the [BLS Handbook of Methods](https://www.bls.gov/opub/hom/cpi/calculation.htm). Lower-level series are adjusted directly, and most high-level indexes are built by aggregating their already-adjusted components.

Some series also receive intervention analysis for one-time or irregular events, such as outliers and level shifts, before the seasonal factors are calculated.

## How do you tell which CPI series a figure uses?

Check the series ID and title on the release or series page. The BLS lists CUSR0000SA0 under the title "All items in U.S. city average, all urban consumers, seasonally adjusted" and CUUR0000SA0 under the same title with "not seasonally adjusted."

The two IDs differ in their first letters, and the titles show which is which. A figure quoted without a series name can be either version, so compare like with like.

## What does this mean for the price and jobs figures you track?

The CPI seasonal factors for each year come from the previous calendar year's price movements, so the adjusted months of the current year rely on factors estimated from earlier data. The BLS recalculates them each February, so an adjusted figure you saw earlier can be republished with different values.

The same effect appears in job openings. The [BLS JOLTS FAQ](https://www.bls.gov/jlt/jltfaq.htm), last modified 2024-12-04, says recalculated seasonal factors add to the monthly revisions of JOLTS estimates. The [JOLTS guide](/guides/what-is-jolts-job-openings/) and the [data revisions guide](/guides/data-revisions-explained/) explain how those revisions work.

## Where to check the official figure

The BLS series pages for [CUSR0000SA0](https://data.bls.gov/timeseries/CUSR0000SA0) and [CUUR0000SA0](https://data.bls.gov/timeseries/CUUR0000SA0) show the latest values, and the [BLS CPI seasonal adjustment page](https://www.bls.gov/cpi/seasonal-adjustment/home.htm) lists the factor revision dates.