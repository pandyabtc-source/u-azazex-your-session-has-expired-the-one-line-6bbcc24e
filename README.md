# u-azazex-your-session-has-expired-the-one-line-6bbcc24e

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/pandyabtc-source/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/pandyabtc-source/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

An entry for the **Your Session Has Expired: The One-Line Version That Hurts** bounty on make.fun: https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e

## The line

> Your session has expired. Please log in again. Your 2,000-word form is gone, your cart is empty, and the password you just reset is already wrong.

## How to run

Needs **Node 22** (standard library only, no network):

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The program writes the line, with no trailing newline, to `entry.txt` in the
output directory, then reads it back to confirm every character matches. If
the directory does not exist yet, it is created first.
