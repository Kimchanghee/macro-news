---
title: "Is the U.S. yield curve inverted today?"
seoTitle: "Is the U.S. Yield Curve Inverted? Spread as of Dec 3, 2026"
description: "The U.S. yield curve is not inverted: the 10-year minus 2-year Treasury spread was +0.22 points on 2026-12-03, per FRED. How to check the daily figure."
question: "Is the U.S. yield curve inverted today?"
answer: "The U.S. yield curve was not inverted on 2026-12-03, the latest reading confirmed for this page. The 10-year Treasury minus 2-year Treasury spread was +0.22 percentage points, as the Federal Reserve Bank of St. Louis reports from Treasury data. A negative spread would mean inversion."
type: question
datePublished: 2026-12-05
updated: 2026-12-05
data_asof: "2026-12-05 (latest observation 2026-12-03)"
indicators: [treasury-yield-curve]
related: [reading-the-yield-curve, how-fomc-decisions-work]
sources:
  - { name: "U.S. Treasury: Daily Treasury Par Yield Curve Rates", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202612" }
  - { name: "U.S. Treasury: Daily Treasury Par Yield Curve Rates, XML feed for December 2026", url: "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612" }
  - { name: "FRED (Federal Reserve Bank of St. Louis): T10Y2Y, 10-year minus 2-year Treasury spread", url: "https://fred.stlouisfed.org/series/T10Y2Y" }
  - { name: "FRED: T10Y3M, 10-year minus 3-month Treasury spread", url: "https://fred.stlouisfed.org/series/T10Y3M" }
  - { name: "FRED: DGS10, 10-year Treasury constant maturity rate (H.15)", url: "https://fred.stlouisfed.org/series/DGS10" }
  - { name: "FRED: DGS2, 2-year Treasury constant maturity rate (H.15)", url: "https://fred.stlouisfed.org/series/DGS2" }
faq:
  - { q: "Is the 3-month spread also positive?", a: "Yes. FRED's 10-year minus 3-month spread (T10Y3M) was +0.74 percentage points on 2026-12-03 and was positive on each of the five most recent observations shown." }
  - { q: "Where does the daily yield data come from?", a: "The U.S. Treasury publishes the daily par yield curve rates, and FRED republishes the constant maturity series with the Federal Reserve H.15 release cited as the source for the 2-year and 10-year yields." }
  - { q: "Does a positive spread mean the curve will not invert later?", a: "No. The spread records the level on each date, and this page does not forecast future readings." }
  - { q: "How precise is the spread?", a: "The spread is published in percentage points to two decimals, and on 2026-12-03 it equals the 10-year yield of 5.08 minus the 2-year yield of 4.86, which is 0.22." }
---

## At a glance

- 10-year minus 2-year spread: +0.22 percentage points on 2026-12-03, per [FRED series T10Y2Y](https://fred.stlouisfed.org/series/T10Y2Y), which is built from U.S. Treasury yields.
- 10-year Treasury constant maturity yield: 5.08% on 2026-12-03, per [FRED series DGS10](https://fred.stlouisfed.org/series/DGS10), citing the Federal Reserve H.15 release.
- 2-year Treasury constant maturity yield: 4.86% on 2026-12-03, per [FRED series DGS2](https://fred.stlouisfed.org/series/DGS2), citing the same H.15 release.
- 10-year minus 3-month spread: +0.74 percentage points on 2026-12-03, per [FRED series T10Y3M](https://fred.stlouisfed.org/series/T10Y3M).
- Last five daily 10-year minus 2-year readings (2026-11-27 to 2026-12-03): all positive, from +0.19 to +0.25 percentage points.

<figure class="nw-chart"><img src="/images/guides/us-yield-curve-inverted-today.svg" width="720" height="420" alt="U.S. 10-year minus 2-year Treasury spread, last five observations" loading="lazy" decoding="async" style="width:100%;max-width:720px;height:auto"><figcaption>Source: FRED series T10Y2Y (Federal Reserve Bank of St. Louis, from U.S. Treasury data), 2026-12-03</figcaption></figure>

## Is the U.S. yield curve inverted on the latest reading?

No. The most recent spread confirmed for this page is +0.22 percentage points on 2026-12-03, so the curve was not inverted on that date. FRED lists 2026-12-04 as its next update, but this page reports no confirmed value for that day.

## How is yield curve inversion measured?

An inverted yield curve means a longer-maturity Treasury yield is lower than a shorter-maturity yield. The series FRED publishes as T10Y2Y measures this as the 10-year yield minus the 2-year yield, in percentage points. A negative result means inversion, and a positive result means the 10-year yield is above the 2-year yield.

The method is: spread = 10-year constant maturity yield − 2-year constant maturity yield. On 2026-12-03 the calculation is 5.08 − 4.86 = 0.22 percentage points, which matches the FRED spread for that date.

## What were the last five daily readings?

| Date | 2-year yield (%) | 10-year yield (%) | 10-year minus 2-year (percentage points) |
|---|---|---|---|
| 2026-11-27 | 4.69 | 4.94 | 0.25 |
| 2026-11-30 | 4.74 | 4.93 | 0.19 |
| 2026-12-01 | 4.84 | 5.06 | 0.22 |
| 2026-12-02 | 4.86 | 5.07 | 0.21 |
| 2026-12-03 | 4.86 | 5.08 | 0.22 |

Source: [FRED series DGS2 and DGS10](https://fred.stlouisfed.org/series/DGS10), both citing the Federal Reserve H.15 release. Spread values match [FRED series T10Y2Y](https://fred.stlouisfed.org/series/T10Y2Y) for the same dates.

Between 2026-11-27 and 2026-12-03 the 2-year yield rose 0.17 points (4.69 to 4.86) and the 10-year yield rose 0.14 points (4.94 to 5.08). Because the 2-year rose faster, the spread narrowed from 0.25 to 0.22 but stayed positive.

## How do the Treasury and FRED figures compare?

The [U.S. Treasury daily par yield feed for December 2026](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value_month=202612) lists 2-year and 10-year yields for 2026-12-01, 2026-12-02 and 2026-12-03, and those values match the FRED figures in the table above. The Treasury feed has no rows for 2026-11-27 or 2026-11-30, so those two readings rest on FRED alone.

The Treasury 3-month yields for the same three days were 4.32, 4.33 and 4.34. Subtracting them from the 10-year yields gives a spread of 0.74 on each day, which matches FRED's T10Y3M series.

## Does the three-month spread show the same sign?

Yes. FRED's 10-year minus 3-month spread (T10Y3M) was +0.74 on 2026-12-01, 2026-12-02 and 2026-12-03, +0.61 on 2026-11-30 and +0.59 on 2026-11-27. Both spreads subtract a shorter yield from the 10-year yield, so the size of the spread depends on which short maturity is used.

## How are the Treasury yields measured?

The Treasury's daily par yield curve rates are derived from bid-side price quotations obtained by the Federal Reserve Bank of New York. Quotations are taken at or near 3:30 p.m. each trading day, according to the Treasury's data notes. Since December 6, 2021, the Treasury has fitted the curve with a monotone convex spline method.

The Treasury notes also state that nominal constant maturity rates are floored at zero. That floor applies to each yield, not to the spread, so the spread can be negative when the 2-year yield is above the 10-year yield.

## What is a constant maturity yield?

A constant maturity yield is a Treasury yield read at a fixed maturity, so the same point on the curve is compared each day. FRED's DGS2 series is titled "Market Yield on U.S. Treasury Securities at 2-Year Constant Maturity, Quoted on an Investment Basis", and DGS10 is the matching 10-year series.

Both series are reported in percent, not seasonally adjusted, at a daily frequency. The T10Y2Y spread is built by subtracting the 2-year series from the 10-year series.

## What does a negative reading mean?

A negative reading means the 2-year yield sits above the 10-year yield, so the shorter bond pays more than the longer one. Inversion describes current yields only. This page records the level of the spread on each date and does not forecast the next reading or any economic outcome.

## Who does this reading affect?

Holders of U.S. Treasury securities can compare their holdings with the same yield levels published in the Treasury table. Anyone whose loan or bond terms refer to a Treasury yield can check the reference rate against these figures. The official series does not identify particular companies, sectors or regions, so this page names none and does not say which way any yield will move.

## How often is the spread updated?

FRED's T10Y2Y and T10Y3M pages show a last-updated stamp of Dec 3, 2026, 4:02 PM CST, and FRED lists Dec 4, 2026 as the next release for T10Y2Y. The DGS2 and DGS10 pages show a last-updated stamp of Dec 4, 2026, 3:16 PM CST, and both still show 2026-12-03 as the latest observation.

The spread is published daily, not seasonally adjusted, in percentage points. A later stamp on one series than another does not change the value for a given date.

## What are common errors when checking the spread?

- Mixing maturities. The 10-year minus 2-year and 10-year minus 3-month spreads can differ in size, so name the pair in any statement about inversion.
- Reading one day as a trend. The last five readings were all positive but close together, between 0.19 and 0.25 points.
- Assuming a date is published. The latest value on this page is 2026-12-03, and no value for 2026-12-04 is shown here.

## Where to check the official figure

The U.S. Treasury publishes the yields on its [Daily Treasury Par Yield Curve Rates](https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?type=daily_treasury_yield_curve&field_tdr_date_value_month=202612) table, and the [FRED T10Y2Y page](https://fred.stlouisfed.org/series/T10Y2Y) gives the daily spread with its publisher and update stamp. Check these two pages for any date after 2026-12-03.

## How to read the full curve

For the full set of maturities rather than the 2-year and 10-year pair, see [how to read the Treasury yield curve](/guides/reading-the-yield-curve/). The policy decisions that shape short-term rates are covered in [how the FOMC sets U.S. interest rates](/guides/how-fomc-decisions-work/).
