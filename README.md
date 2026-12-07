# No Shifts. No Buyers. No Credit.

[![Competition](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![Rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/Hendr1010/chaos-forecast-2027-entry/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)
[![Reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/Hendr1010/chaos-forecast-2027-entry/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

Entry for [The 2027 Chaos Forecast Open](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b) on make.fun.

## The forecast

> April 2027: the car plant idles 4,000 workers, the lot holds 900 unsold cars, and the gate sign reads: 'No shifts. No buyers. No credit.'

One line, 137 characters. A dated scene that traces the 2027 economic
crisis to jobs (4,000 workers idled), trade (900 unsold cars) and
credit ("No credit"), ending on a gate sign with a cadence that lands
in one hearing.

## How it works

`main.ts` writes the fixed forecast line to `entry.txt` in the output
directory (`$MAKEFUN_OUTPUT_DIR`, or `/output` by default). It checks
the line first — 1 to 140 characters, a single line, not only
whitespace — then reads the file back and fails unless the bytes match
exactly. No network, no randomness, no clock: every run writes the
same bytes.

Run it:

```sh
node main.ts
```
