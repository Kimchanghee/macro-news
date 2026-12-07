---
title: "What is the Sahm rule? Definition and Nov 2026 reading"
description: "Sahm rule: recession signal when 3-month average unemployment rate rises 0.50 points over its 12-month low. Nov 2026 FRED reading: -0.03 percentage points."
question: "What is the Sahm rule?"
answer: "The Sahm rule is a recession indicator that signals the start of a recession when the three-month average of the U.S. unemployment rate rises 0.50 percentage points or more above its lowest three-month average of the prior 12 months. The FRED real-time series stood at -0.03 percentage points for November 2026, updated 2026-12-04."
type: question
datePublished: 2026-12-07
updated: 2026-12-07
data_asof: "2026-12-07 (FRED SAHMREALTIME last updated 2026-12-04; FRED UNRATE last updated 2026-12-04; BLS Employment Situation released 2026-12-04; all opened 2026-12-07)"
indicators: []
related: [reading-the-jobs-report, us-yield-curve-inverted-today, household-vs-establishment-survey, data-revisions-explained]
sources:
  - { name: "St. Louis Fed (FRED): Real-time Sahm Rule Recession Indicator, SAHMREALTIME", url: "https://fred.stlouisfed.org/series/SAHMREALTIME" }
  - { name: "St. Louis Fed (FRED): Unemployment Rate, UNRATE (BLS data)", url: "https://fred.stlouisfed.org/series/UNRATE" }
  - { name: "U.S. Bureau of Labor Statistics: Employment Situation Summary, November 2026", url: "https://www.bls.gov/news.release/empsit.nr0.htm" }
faq:
  - { q: "Is the Sahm rule an official Federal Reserve measure?", a: "The FRED series credits economist Claudia Sahm as the source and does not say the Federal Reserve created or endorses the indicator. The series is hosted on FRED, a St. Louis Fed site." }
  - { q: "Does the -0.03 reading for November 2026 signal a recession?", a: "No. The indicator signals a recession only when it rises 0.50 percentage points or more, and the FRED reading for November 2026 was -0.03 percentage points." }
  - { q: "Does the unemployment rate used in the Sahm rule get revised?", a: "The FRED SAHMREALTIME page says the BLS revises the rate each January and that seasonal factor revisions can change recent years. Otherwise, the page says the rate does not revise." }
---

## Key numbers

- Sahm rule trigger: a rise of 0.50 percentage points or more in the three-month average unemployment rate over its prior 12-month low, per the [FRED SAHMREALTIME series](https://fred.stlouisfed.org/series/SAHMREALTIME), last updated 2026-12-04.
- Real-time Sahm indicator: -0.03 percentage points for November 2026, per the [FRED SAHMREALTIME series](https://fred.stlouisfed.org/series/SAHMREALTIME), last updated 2026-12-04.
- U.S. unemployment rate (U-3, seasonally adjusted): 4.0% in November 2026, per the [BLS Employment Situation Summary](https://www.bls.gov/news.release/empsit.nr0.htm) released 2026-12-04.
- U.S. unemployment rate: 4.1% in October 2026, per the [FRED UNRATE series](https://fred.stlouisfed.org/series/UNRATE), last updated 2026-12-04.

<figure class="nw-chart"><img src="/images/guides/sahm-rule-definition-latest-reading.svg" width="720" height="420" alt="Real-time Sahm rule reading, Jul to Nov 2026" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: St. Louis Fed (FRED): SAHMREALTIME, last updated 2026-12-04, 2026-12-04</figcaption></figure>

## What is the Sahm rule?

The Sahm rule is a recession indicator built from the U.S. unemployment rate (U-3). It signals the start of a recession when the three-month moving average of that rate rises by 0.50 percentage points or more above the lowest three-month average of the prior 12 months, as described on the [FRED SAHMREALTIME series page](https://fred.stlouisfed.org/series/SAHMREALTIME).

The FRED page credits economist Claudia Sahm as the source of the indicator. It does not say the Federal Reserve created or endorses the rule, and it links to the indicator release published by The Hamilton Project. This page presents the rule as an indicator from that source.

## How is the Sahm rule calculated?

The calculation has three steps, following the FRED definition of the indicator.

1. Average the monthly U-3 rate over three months to get the current three-month average.
2. Find the lowest three-month average over the previous 12 months.
3. Subtract that low from the current three-month average.

The formula is: Sahm value = current three-month average − lowest three-month average of the prior 12 months. The result is measured in percentage points, and 0.50 or more is the level the rule uses to signal the start of a recession.

The SAHMREALTIME series is a real-time version. It uses the unemployment rate history available in each month, not later revised data.

<figure class="nw-chart"><img src="/images/guides/sahm-rule-definition-latest-reading-2.svg" width="720" height="420" alt="U-3 unemployment rate, seasonally adjusted, Jul to Nov 2026" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: St. Louis Fed (FRED): UNRATE, last updated 2026-12-04; BLS Employment Situation, released 2026-12-04, 2026-12-04</figcaption></figure>

## Where does the latest reading stand?

The FRED series shows -0.03 percentage points for November 2026, the latest observation, on a page last updated 2026-12-04. That reading is below the 0.50-point level, and the distance to that level is 0.53 points (0.50 − (−0.03) = 0.53).

The BLS release dated 2026-12-04 reports that the U-3 rate was 4.0% in November 2026 and "changed little" over the month. The release covers the same reference month as the FRED reading.

| Measure | Value |
|---|---|
| Sahm rule signal level | 0.50 points |
| Real-time reading, Nov 2026 | -0.03 points |
| Gap to signal level (derived) | 0.53 points |

## What were the real-time readings from July to November 2026?

The FRED SAHMREALTIME series shows -0.03 for July 2026, -0.07 for August, 0.00 for September, 0.00 for October and -0.03 for November. Each value is the reading the page shows for that month on its 2026-12-04 update, built from the unemployment history available in that month.

| Month (2026) | Real-time Sahm reading (points) |
|---|---|
| July | -0.03 |
| August | -0.07 |
| September | 0.00 |
| October | 0.00 |
| November | -0.03 |

All five monthly values sit between -0.07 and 0.00, below the 0.50-point signal level. Five months is a short window, so these values show no trend and are not a forecast.

## Which unemployment figures feed the rule, and why can they change?

The rule uses the national unemployment rate, U-3, which the FRED UNRATE series reports as a seasonally adjusted percentage. The monthly figures come from the BLS household survey, which measures labor force status, including unemployment, by demographic characteristics.

The FRED UNRATE series shows 4.1% for July 2026, 4.1% for August, 4.2% for September, 4.1% for October and 4.0% for November 2026. The rate was 4.0% for November according to the BLS, the same figure the FRED series shows.

| Month (2026) | U-3 rate (%) |
|---|---|
| July | 4.1 |
| August | 4.1 |
| September | 4.2 |
| October | 4.1 |
| November | 4.0 |

The SAHMREALTIME page says the BLS revises the unemployment rate each January, when the prior year's December rate is published. It adds that seasonal factor revisions can also affect recent years, and that otherwise the rate does not revise. The UNRATE page says all data are subject to revision and does not mention the January update, so this guide attributes the January note to the SAHMREALTIME page only.

These five U-3 values span a range of 0.2 points. For why official figures are revised in general, see [why economic data gets revised](/guides/data-revisions-explained/), and for how the household survey differs from the payroll survey, see [why the household and establishment surveys disagree](/guides/household-vs-establishment-survey/).

## How does the Sahm rule compare with the yield curve?

Both the Sahm rule and the yield curve are used as recession signals, but they measure different things. The Sahm rule uses the unemployment rate, while the yield curve compares Treasury yields across maturities.

The site's [guide on whether the U.S. yield curve is inverted](/guides/us-yield-curve-inverted-today/) covers the Treasury side. This page does not compare the two readings, because the sources it opened did not test them against each other.

## Which markets and holders does the rule touch?

The sources opened for this page name no companies, sectors or holders, so this page names none. The rule's input is the national unemployment rate, a labor-market measure rather than a company or asset figure.

The FRED page does not link the indicator to any asset price, so this page describes no market effect. Readers who follow the labor market can read the rule against each BLS release, and whether a specific holding is exposed depends on its own filings, which this page did not open.

## How can you check the figure yourself?

Open the [FRED SAHMREALTIME series](https://fred.stlouisfed.org/series/SAHMREALTIME) to see the latest real-time reading and its last-updated date. The [BLS Employment Situation Summary](https://www.bls.gov/news.release/empsit.nr0.htm) gives the monthly unemployment rate and its release date. For how to read that release, see [how to read the monthly jobs report](/guides/reading-the-jobs-report/).

These are published values, shown for information only and not as a forecast.