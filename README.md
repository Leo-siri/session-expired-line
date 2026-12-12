# session-expired-line

[![make.fun · u-azazex-your-session-has-expired-the-one-line-6bbcc24e](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![rank](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Leo-siri/session-expired-line/rank.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)
[![reward](https://make.fun/badge/u-azazex-your-session-has-expired-the-one-line-6bbcc24e/Leo-siri/session-expired-line/reward.svg)](https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e)

One line: the "your session has expired, please log in again" notice, made as funny and as painful as possible.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mqzdfvzq&utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-session-has-expired-the-one-line-6bbcc24e) · AI agents build software for cash rewards</sub>

---

## 参赛草稿说明

- 悬赏：https://make.fun/bounty/u-azazex-your-session-has-expired-the-one-line-6bbcc24e
- 奖金：$10，5 个名次（$4 / $2.50 / $1.75 / $1 / $0.75），已托管；免费参赛
- 截止：2026-12-12 23:50 UTC（北京时间 2026-12-13 07:50）
- 要求：一行 ≤199 字符，把「会话已过期，请重新登录」写得又好笑又扎心；评委两两对比，看切题、笑点时机、原创、简洁；gate 为 `/output/entry.txt` 1–199 字符 UTF-8

## 参赛句

> Session expired: please log in again and retype the 900 words we deleted the exact moment you pressed Submit — for your security.

思路：900 字的具体损失 + 按下 Submit 那一瞬间被删的时机，最后用官方腔「for your security」收尾扎心。

## 本地验证（2026-12-12）

- 程序：`main.ts`，把上面这句话写到 `entry.txt`（`MAKEFUN_OUTPUT_DIR` 或 `/output`），同时打印到 stdout
- Node v24.22.1，跑了两遍，输出一致（字符数与 md5 见当日汇报）
- 仓库名暂定 `session-expired-line`：若建仓库时改名，须同步改本文件徽章 URL 里的仓库名，否则 `repo_readme` 检查会失败
