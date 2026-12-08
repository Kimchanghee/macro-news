---
title: "Treasury par yield curve rates: definition, latest figures"
description: "Treasury par yield curve rates are Treasury's daily yields by maturity. The 10-year was 5.01% and the 30-year 5.37% on 2026-12-04, per the Treasury daily data."
question: "What are Treasury par yield curve rates?"
answer: "Treasury par yield curve rates are the daily yields the U.S. Department of the Treasury publishes for each maturity, from 1 month to 30 years. The 10-year rate was 5.01% on 2026-12-04, per the Treasury daily data, and FRED's 10-year series shows the same value, as checked on 2026-12-08."
type: glossary
datePublished: 2026-12-08
updated: 2026-12-08
data_asof: "2026-12-08 (U.S. Treasury Interest Rate Statistics page and Treasury Yield Curve Methodology page dated 2025-02-18, both opened 2026-12-08; FRED DGS10 page opened 2026-12-08; Treasury daily figures from the site treasury dataset as of 2026-12-07)"
indicators: []
related: [reading-the-yield-curve, mortgage-rate-vs-10-year-treasury-yield, us-yield-curve-inverted-today]
sources:
  - { name: "U.S. Treasury: Interest Rate Statistics", url: "https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics" }
  - { name: "U.S. Treasury: Treasury Yield Curve Methodology", url: "https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics/treasury-yield-curve-methodology" }
  - { name: "U.S. Treasury: Daily Treasury Par Yield Curve Rates table, December 2026", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202612" }
  - { name: "Federal Reserve Bank of St. Louis (FRED): 10-Year Treasury series, DGS10", url: "https://fred.stlouisfed.org/series/DGS10" }
faq:
  - { q: "Is the 10-year Treasury par yield the same as the 10-year series on FRED?", a: "Both showed 5.01% on 2026-12-04. FRED labels its DGS10 series a market yield on an investment basis from the Federal Reserve H.15 release, so the two publishers name the series differently." }
  - { q: "When does Treasury collect the quotes and post the daily curve?", a: "The Federal Reserve Bank of New York collects the quotations at about 3:30 p.m. each business day, per the Treasury interest rate statistics page. The Treasury methodology page says rates are usually posted by 6:00 p.m. Eastern on trading days, but may be delayed." }
  - { q: "Does the 10-year Treasury yield set mortgage rates?", a: "The sources opened for this page do not establish that link. The site's mortgage page compares a 30-year mortgage rate with the 10-year Treasury yield as separate series." }
---

## Key numbers

- 10-year Treasury par yield: 5.01% on 2026-12-04, per the Treasury daily par yield data in the site dataset (as of 2026-12-07), matched by the [FRED 10-year Treasury series](https://fred.stlouisfed.org/series/DGS10).
- 30-year Treasury par yield: 5.37% on 2026-12-04, per the same Treasury daily data.
- 2-year Treasury par yield: 4.79% on 2026-12-04, per the same Treasury daily data.
- Curve collection: closing bid prices for the most recently auctioned securities, collected at about 3:30 p.m. each business day, per the [Treasury Interest Rate Statistics page](https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics), opened 2026-12-08.
- Curve inputs: 4- to 52-week bills, 2- to 10-year notes, and 20- and 30-year bonds, per the [Treasury Yield Curve Methodology page](https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics/treasury-yield-curve-methodology), dated 2025-02-18.
- Method: the same methodology page describes a monotone convex fit.

<figure class="nw-chart"><img src="/images/guides/treasury-par-yield-curve-rates.svg" width="720" height="420" alt="10-year Treasury par yield, 2025-04-30 to 2025-05-08 (%)" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: U.S. Treasury Daily Treasury Par Yield Curve Rates, as held in the site treasury dataset, 2025-04-30 to 2025-05-08 (dataset as of 2026-12-07)</figcaption></figure>

## What is a Treasury par yield curve rate?

A Treasury par yield curve rate is the par yield the U.S. Treasury publishes for one point on its daily curve. The [Treasury Interest Rate Statistics page](https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics) describes the curve as relating the par yield on a security to its time to maturity, and it does not list specific maturities.

The same page links five daily products: par yield curve rates, par real yield curve rates, bill rates, long-term rates with extrapolation factors, and real long-term rate averages. This guide covers only the par yield curve rates.

The site's Treasury dataset carries 13 tenors: 1 Mo, 2 Mo, 3 Mo, 4 Mo, 6 Mo, 1 Yr, 2 Yr, 3 Yr, 5 Yr, 7 Yr, 10 Yr, 20 Yr and 30 Yr. Some tenors are blank on a given day; the 2 Mo and 4 Mo values were blank on 2026-12-04.

## Which securities are the inputs to the curve?

The [Treasury Yield Curve Methodology page](https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics/treasury-yield-curve-methodology) lists the input securities: 4-, 6-, 8-, 13-, 17-, 26- and 52-week bills; 2-, 3-, 5-, 7- and 10-year notes; and 20- and 30-year bonds. Bill inputs are bid discount rates, which the page says correspond to bond equivalent yields.

The page describes the inputs as indicative bid-side quotations, not actual transactions. It also says Treasury may change the inputs or the methodology at its discretion.

<figure class="nw-chart"><img src="/images/guides/treasury-par-yield-curve-rates-2.svg" width="720" height="420" alt="Treasury par yields by maturity, 2026-12-04 (%)" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: U.S. Treasury Daily Treasury Par Yield Curve Rates, as held in the site treasury dataset, 2026-12-04 (dataset as of 2026-12-07)</figcaption></figure>

## How does Treasury build the daily curve?

Treasury starts from the closing bid prices of the most recently auctioned Treasury securities in the over-the-counter market. The Federal Reserve Bank of New York collects the indicative quotations at about 3:30 p.m. each business day, per the [Treasury interest rate statistics page](https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics).

The methodology page converts prices to yields and bootstraps instantaneous forward rates at each input maturity, so the inputs are priced without error in sequence. A monotone convex interpolation then fits forward rates between the input points, and the other maturities are read from that fit. The page is dated 2025-02-18 and says the method replaced the quasi-cubic Hermite spline method on 2021-12-06. For how to read the slope and shape of the curve, see the [guide to reading the Treasury yield curve](/guides/reading-the-yield-curve/).

## When is the daily curve published?

The quotations are gathered at about 3:30 p.m. Eastern on each business day, and the methodology page says rates are usually posted by 6:00 p.m. Eastern on trading days. The page adds that posting can be delayed.

The Treasury interest rate statistics page shows no explicit publication date, so the 6:00 p.m. timing comes from the methodology page alone. Check the publication time against the Treasury table for the month before relying on it.

## What were the latest Treasury par yields by maturity?

| Maturity | Par yield (%) |
|---|---|
| 1 Mo | 4.28 |
| 3 Mo | 4.34 |
| 6 Mo | 4.51 |
| 1 Yr | 4.67 |
| 2 Yr | 4.79 |
| 5 Yr | 4.85 |
| 10 Yr | 5.01 |
| 30 Yr | 5.37 |

The table shows 8 of the 13 tenors for 2026-12-04, from the Treasury daily data in the site dataset (as of 2026-12-07). When the Treasury daily table page was opened again on 2026-12-08, it still showed only a loading message with no yield values, so these values are not confirmed against that page.

The 10-year yield of 5.01% was 0.22 percentage points above the 2-year yield of 4.79% (derived: 5.01 minus 4.79). For the year-to-year comparison used to judge inversion, see the [guide on whether the U.S. yield curve is inverted](/guides/us-yield-curve-inverted-today/).

## How did the 10-year par yield move in early May 2025?

The 10-year par yield rose from 4.17% on 2025-04-30 to 4.37% on 2025-05-08, a gain of 0.20 percentage points (derived: 4.37 minus 4.17), per the Treasury daily data in the site dataset. The path was not steady: it reached 4.36% on 2025-05-05, eased to 4.26% on 2025-05-07, and then rose to 4.37%.

| Date | 10 Yr par yield (%) |
|---|---|
| 2025-04-30 | 4.17 |
| 2025-05-01 | 4.25 |
| 2025-05-02 | 4.33 |
| 2025-05-05 | 4.36 |
| 2025-05-06 | 4.30 |
| 2025-05-07 | 4.26 |
| 2025-05-08 | 4.37 |

## How do the 3-month and 30-year yields compare?

On 2026-12-04 the 3-month yield was 4.34% and the 30-year was 5.37%, a difference of 1.03 percentage points (derived: 5.37 minus 4.34), per the Treasury daily data in the site dataset. The highest listed value was not at 30 years: the 20-year yield was 5.42% on the same day, above the 30-year figure.

## Why do the Treasury and FRED 10-year figures match?

FRED's DGS10 page lists the Board of Governors of the Federal Reserve System as the source, through its H.15 Selected Interest Rates release, and cites Treasury's yield curve methodology as background. The series is a daily, percent, not seasonally adjusted yield, and the page shows 5.01% for 2026-12-04, last updated 2026-12-07 at 3:16 p.m. CST.

The two figures agree on that date, but they come from different publishers. Use the Treasury table for the par curve and the FRED page for the H.15 series.

## Who is affected by Treasury yield levels?

Treasury securities are debt issued by the U.S. government, and the yields on this page describe that debt by time to maturity. The sources opened for this page name no companies, lenders or borrower groups tied to these figures, so no company examples are given.

The site's [mortgage comparison page](/guides/mortgage-rate-vs-10-year-treasury-yield/) sets a 30-year mortgage rate against the 10-year Treasury yield as separate series, which is the reader-facing link to a household borrowing decision.

## How do you check the figures yourself?

Open the [Treasury Interest Rate Statistics page](https://home.treasury.gov/policy-issues/financing-the-government/interest-rate-statistics), follow its link to the Daily Treasury Par Yield Curve Rates table for the month, and compare the tenor values with those above. The [FRED 10-year series](https://fred.stlouisfed.org/series/DGS10) lists its frequency as daily and shows the latest observation. These are published values, shown for information and not as a forecast.
