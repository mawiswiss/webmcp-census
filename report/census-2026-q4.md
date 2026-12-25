# The WebMCP Census, Q4 2026

On 24 and 25 December 2026 the census loaded the 9,397 live sites of the webmcp.com directory in Chromium 161 with WebMCP enabled. In Q3 the directory had 2,964 sites. All of them are still listed, so this report also compares those sites with themselves.

- 6,263 sites registered tools Chrome could see, 43,852 in total. That is 66.6% of all sites, up from 59.0%.
- The whole increase comes from new sites. Among the 2,964 sites of Q3, the share fell from 59.0% to 55.6%.
- 18,607 tools on 4,414 sites are labelled read-only (`readOnlyHint: true`) and have no risky name like `send` or `delete`, so the census called them. 70.3% worked on every valid call. In Q3 it was 68.7%.
- One bad call is enough to count a tool as failed: an error, a `null` in the result or a result that cannot be serialised. Counting the tools whose only problem is a `null`, a made-up id the site does not know, a login or one of the generator's edge values, about 86% work.
- 33.0% of tools carry no annotation at all, down from 38.6%. `consequentialHint` is on 1.4% of tools.

![Share of executed read-only tools that pass, by directory category](https://raw.githubusercontent.com/mawiswiss/webmcp-census/v2026.4/report/pass-rate.svg)

## The same sites, one quarter later

| The 2,964 sites of Q3 | Q3 | Q4 |
| --- | --- | --- |
| Sites with tools | 1,748 (59.0%) | 1,649 (55.6%) |
| Tools seen | 9,149 | 9,736 |
| Tools called | 3,842 | 4,433 |
| Tools that worked on every call | 68.7% | 71.4% |
| Sites where every called tool worked | 455 of 931 | 552 of 1,058 |
| Parameters with a description | 59.2% | 82.6% |

279 sites showed tools in Q3 and load without any now. 184 of them are hotels that all had the same five tools, such as `get_hotel_rooms` and `check_availability`. In Q3 185 sites had these tools. In Q4 none has them. Without these 185 sites, the share of sites with tools rose from 56.2% to 59.3%.

The new browser is not the reason. A sample of 24 of the 279 sites was loaded again on 26 December, in the Chromium of Q3 and in the one of Q4. No tool showed up in either. One of the 24 sites did not load at all.

The hotels also explain most of the jump in described parameters. Their tools had none. Without them it went from 78.6% to 82.6%.

In the other direction, 140 sites that showed no tools in Q3 have them now.

3,356 tools were called in both quarters. 70.9% of them worked in Q3 and 70.0% in Q4. 57 started to work and 87 stopped. 38 of those 87 returned JSON as a string in Q3. The new audit engine looks inside such strings, so at least part of these failures come from the stricter check. So the tools that were there before did not get better. The higher rate comes from the exchange around them. 75.9% of the 1,077 tools called only in Q4 work. Of the 486 tools called only in Q3 it was 53.5%.

## The new sites

6,433 sites are new in the directory, and 71.7% of them show tools. 2,262 of them sit on a free hosting address such as `vercel.app`, `github.io` or `chatgpt.site`. In Q3 there were 31 of those. 86.1% of the new ones show tools, against 63.9% of the new sites on other addresses.

Their tools work about as often as the others. It is 68.3% on the free addresses and 71.2% on the rest of the new sites.

## What fails

- 5,527 of the 18,607 called tools failed. For 2,275 of them a `null` in the result is the only reason.
- Commerce is the weakest category with 57.0%. The commerce sites of Q3 improved from 65.1% to 67.8%. The new ones reach 50.0%.
- Travel and events went from last to first, from 58.5% to 77.2%. Sites in this category still show tools least often, 53.7%.
- 2,485 sites the directory lists with tools registered nothing Chrome could see. 915 of them are marked as using a polyfill.
- The most common finding is the same as in Q3: 2,824 sites accept input their own schema calls invalid. It does not fail a tool.

## What to keep in mind

Q3 ran on a laptop with Chromium 156 and engine 0.3.0. Q4 ran on GitHub's runners with Chromium 161 and engine 0.8.1. Fewer sites blocked the census than in Q3, 4.3% against 6.5%, and 2.1% ended in an error against 2.4%. The number of findings per rule is not comparable between the two quarters, because the rules changed with the engine.

One site used more than 4 GB of memory and stopped the runner twice. The census now ends such a site and records it as an error. 587 sites were therefore audited a day later than the rest.

The numbers come from [`data/summary.json`](https://github.com/mawiswiss/webmcp-census/blob/v2026.4/data/summary.json), [`data/learnings.json`](https://github.com/mawiswiss/webmcp-census/blob/v2026.4/data/learnings.json) and, for the comparison, from `data/census.csv` and the raw records of [Q3](https://github.com/mawiswiss/webmcp-census/releases/tag/v2026.3) and [Q4](https://github.com/mawiswiss/webmcp-census/releases/tag/v2026.4). The method and its limits are in [METHOD.md](https://github.com/mawiswiss/webmcp-census/blob/v2026.4/METHOD.md). The other charts: [top findings](https://github.com/mawiswiss/webmcp-census/blob/v2026.4/report/top-findings.svg), [annotations](https://github.com/mawiswiss/webmcp-census/blob/v2026.4/report/annotations.svg), [Ora grade against execution](https://github.com/mawiswiss/webmcp-census/blob/v2026.4/report/ora-vs-execution.svg).
