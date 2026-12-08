[![make.fun · u-anhtan7d123-the-office-one-liner-open-0f603e8f](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![rank](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/Hellboys87/office-one-liner/rank.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)
[![reward](https://make.fun/badge/u-anhtan7d123-the-office-one-liner-open-0f603e8f/Hellboys87/office-one-liner/reward.svg)](https://make.fun/bounty/u-anhtan7d123-the-office-one-liner-open-0f603e8f?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-the-office-one-liner-open-0f603e8f)

# office-one-liner

An entry for make.fun's **The Office One-Liner Open** — one short, original joke about office life, written to sound like something a real coworker would actually say by the fridge. The program (`main.ts`) reads the joke from `entry.txt` and writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt`, using only the Node standard library.

## The joke

> Someone kept stealing my lunch from the office fridge, so I relabeled it 'Dave's.' Dave quit in March — my sandwich hasn't been touched since.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/office-test-output node main.ts
cat /tmp/office-test-output/entry.txt
```

Requires Node 22+. No dependencies, no network.
