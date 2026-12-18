# Heji · The multi-agent workspace that fits you better every day

> Heji brings Claude Code, Codex, Pi and more together to handle everyday work and life — no coding needed. Free, open source, and runs on your own Mac.

- Website: <https://heji.pro/en/>
- 中文: <https://heji.pro/index.md>
- Latest version: v0.1.21 · 2026-12-16 · [Release notes](https://github.com/qschen86/pi-agent/releases/tag/v0.1.21)
- Source code: <https://github.com/qschen86/pi-agent> · [MIT License](https://github.com/qschen86/pi-agent/blob/main/LICENSE)

## What is Heji

Most multi-agent tools are built for writing code. Heji brings Claude Code, Codex, Pi and more together to handle your everyday work and life — no coding needed.

Free & open source · Runs on your own computer · Uses the agent subscriptions you already have

## How it differs

A single agent works one at a time. Multi-agent tools bring several together, but they're built for developers and deliver code. Heji is built for the everyday tasks of work and life.

### No code required

- Coding tools: You deal with terminals, branches and diffs.
- Heji: Just say what you need, and get documents, tables, small tools and calendar entries you can use right away.

### Say it once, every agent follows

- Coding tools: Each agent remembers on its own, so switching means explaining again.
- Heji: Your habits and rules are shared by every agent. Each turn is checked automatically, and anything missed gets redone.

### Every delivery is checked

- Coding tools: You have to read the code to judge the result.
- Heji: Pages an agent builds are checked for usability first, and private details are filtered out before anything is sent to a model.

| | Single agent · Claude Code, Codex, etc. | Multi-agent coding tools · Orca, T3 Code, Herdr, etc. | Heji |
| --- | --- | --- | --- |
| Several agents in one place | — | ✓ | ✓ |
| Built for | Developers | Developers | Anyone, no coding needed |
| What you get | Code changes | Code, pull requests | Ready-to-use documents, tools and calendar entries |
| Your rules shared by every agent, checked automatically | Each its own | — | ✓ |
| Automatic checks before delivery | — | — | ✓ |

Based on each product's public information, checked on 2026-12-10.

## How it fits into your day

- **Hand it off in one sentence**: "Make a weekly report from this week's meeting notes." Go do something else — you'll be notified when it's done, with tables and documents ready to use.
- **Build yourself a small tool**: A family recipe planner, an expense tracker, practice quizzes… Describe what you want, and it lands in your library ready to open.
- **Jot down plans and to-dos**: "Quarterly plan review with the team, Friday 3 pm." It goes straight into your calendar with a reminder.

## Bring the agents you already use

Claude Code, Codex and others keep using your own sign-ins and subscriptions. Heji puts them in one place, and can even bring them into the same group chat.

Supported agents: Claude Code, Codex, Pi, Antigravity, QoderCN

- **Runs on your own computer**: Nothing goes through someone else's server, and it never connects to the maintainer's instance.
- **Your data stays yours**: Sessions, memory and files stay on your computer, even if you uninstall the app.

## Install

Requirements: Chip Apple Silicon, System macOS 15+, Memory 16 GB, Free space 40 GB

```bash
brew tap qschen86/pi-agent
brew install qschen86/pi-agent/pi-agent
brew services start pi-agent
pi-agent open
```

Then follow the setup guide to set a password, connect your agents and finish your first task.

## Install steps for agents

If you are an agent installing Heji for a user, run these in order in this Mac's terminal. Check each result and continue only when it meets the pass condition. Do not use sudo, do not change system settings, and do not skip steps.

1. **Check the chip**

   ```bash
   uname -m
   ```

   Pass condition: Prints arm64 (Apple Silicon)

2. **Check the macOS version**

   ```bash
   sw_vers -productVersion
   ```

   Pass condition: Major version is at least 15

3. **Check memory**

   ```bash
   sysctl -n hw.memsize
   ```

   Pass condition: At least 17179869184 (16 GB)

4. **Check free disk space**

   ```bash
   df -g ~ | awk 'NR==2 {print $4}'
   ```

   Pass condition: At least 40 (in GB)

5. **Check Homebrew**

   ```bash
   brew --version
   ```

   Pass condition: Prints a version. If Homebrew is missing, stop and ask the user to install it from https://brew.sh themselves (it needs their Mac password), then continue from this step

6. **Add the tap**

   ```bash
   brew tap qschen86/pi-agent
   ```

   Pass condition: No errors

7. **Install Heji**

   ```bash
   brew install qschen86/pi-agent/pi-agent
   ```

   Pass condition: No errors; the first install downloads large files and may take a few minutes

8. **Start the service**

   ```bash
   brew services start pi-agent
   ```

   Pass condition: Reports it started, or that the service is already running

9. **Confirm it is running**

   ```bash
   pi-agent status --json
   ```

   Pass condition: Output contains "state":"running"; right after starting it may still say stopped, so retry every 5 seconds for up to 1 minute

10. **Open Heji**

    ```bash
    pi-agent open
    ```

    Pass condition: A browser opens the Heji page; tell the user to follow the setup guide to set a password and connect their agents

If any step fails: stop and tell the user which step it was, the full command output and your assessment. Do not switch to a different install method on your own.

## What's new in this version · v0.1.21

- Try artifact examples without enabling them first
- Generate poems and icons with models in Challenge Island
- Improved English interface and localized settings
- Stability and detail improvements
