# AI Agent Dashboard

<p align="center">
  <a href="https://www.devoku.com/">
    <img src="assets/banner.png" width="900" alt="AI Agent Dashboard banner with three inputs feeding one agent and a sample list of agents marked running, scheduled and idle" />
  </a>
</p>

An [AI agent dashboard](https://www.devoku.com/ai-agents/dashboard/) shows what each of your agents is doing, which one failed and what to do about it. Once you run more than two or three agents, you need one place to look each morning.

This guide shows how to use the Devoku app as that place. You will create it in four steps, learn which button answers which question, and fix a failed run from start to finish. The repo also includes a small run board, a web page that turns a CSV log into a chart of your agents' recent runs.

**In a hurry?** Something has already failed: go to [Fix a failed run](#fix-a-failed-run).

## Contents

- [What is an AI agent dashboard?](#what-is-an-ai-agent-dashboard)
- [Create your dashboard on Devoku in 4 steps](#create-your-dashboard-on-devoku-in-4-steps)
- [Six questions and where to click](#six-questions-and-where-to-click)
- [Fix a failed run](#fix-a-failed-run)
- [Keep it from failing again](#keep-it-from-failing-again)
- [What works on the phone and what needs the web app](#what-works-on-the-phone-and-what-needs-the-web-app)
- [A five minute morning check](#a-five-minute-morning-check)
- [Add charts with the run board](#add-charts-with-the-run-board)
- [When you need a different dashboard](#when-you-need-a-different-dashboard)
- [What it costs](#what-it-costs)
- [FAQ](#faq)

## What is an AI agent dashboard?

It is the screen where you see your agents' work and act on it. Products with that name do very different jobs, so check which kind you are looking at.

| Kind | What it shows | Best for | Example |
|---|---|---|---|
| Control panel | Each agent's state, schedule, files and browser, with buttons to step in | People whose agents do business jobs | Devoku |
| Tracing dashboard | Charts of model calls, cost and tool errors | Developers who build agents in code | [Sentry](https://docs.sentry.io/product/agents/dashboards/) |
| Task board | Work assigned to agents and handed back for review | Teams who run agents on their own servers | [mission-control](https://github.com/builderz-labs/mission-control) |
| Suite analytics | Results of the agents inside one vendor's product | Teams already on that product | [Salesforce Agentforce](https://www.salesforce.com/agentforce/observability/) |

An **AI agent command center** is a dashboard you can act from. Some people call it mission control. AI agents report their state there, and you can stop, retry or redirect them from the same screen. If a dashboard shows you a failure and you have to open another tool to fix it, it is only a status page.

## Create your dashboard on Devoku in 4 steps

There is nothing to host or design. The Devoku app is the dashboard, and it fills up as you add agents. They run on a cloud computer that stays on when your laptop is closed. The app calls an agent an **AI employee**.

### Step 1: create your account

Open [app.devoku.com](https://app.devoku.com/) and choose **Create account**. Sign up with a work email, Google or Apple.

<p align="center"><img src="assets/create-account.png" width="360" alt="Devoku sign in screen with the Create account tab" /></p>

### Step 2: add one agent per job

Every agent you add becomes a row in the list on the left, and that list is the front page of your dashboard. Choose **Hire AI Employee**, name the agent after its job and choose the AI it runs on. Devoku Jet needs no outside key. Claude Code, Codex and Cursor use your own API key.

Keep to one job per agent. If "Parcel check" fails, you know what broke. If "Assistant 1" fails, you have to go and find out.

<p align="center"><img src="assets/choose-engine.png" width="330" alt="Choose engine step with Devoku, Cursor, Claude Code and Codex" /></p>

### Step 3: give it the job and a schedule

The schedule gives your dashboard something to report: a next run, a list of recent runs and any failures. Describe the job in the agent's chat and check the first result by hand. Then tell it when to repeat, or open **AUT** and fill in the prompt, the first run and the gap yourself. The gap is in minutes, so once a day is 1440.

<p align="center"><img src="assets/automator.png" width="420" alt="Example Automator prompt for a parcel check that runs every day at 7:15 a.m." /></p>

### Step 4: add the phone app and turn on alerts

Install Devoku on iOS or Android and sign in with the same account. Your agents and chats are already there. Then turn on notifications for finished and failed runs, so you hear about a problem before someone asks you about it.

<!-- SCREENSHOT: notifications | Notification settings in the Devoku app with Agent completed and Agent failed turned on -->

## Six questions and where to click

Your agents are listed on the left. Open one, and a bar of short button names appears above its chat. Each button answers one of the questions you will have.

<p align="center"><img src="assets/control-bar.png" width="560" alt="Devoku app with the agent list on the left and the AUT, SET, BRN, 247 and WEB buttons above the chat" /></p>

### 1. Which agent needs me?

Look at the list. An agent that is **working** shows a small green grid next to its name. The others are idle, which is normal between runs. With a long list, type a few letters of a name in the search box.

<p align="center"><img src="assets/agent-list.png" width="334" alt="Agent list with Report checker marked as working and two other agents idle" /></p>

### 2. What runs next, and did the last run happen?

Open **AUT**, the Automator. It shows the next scheduled run and the recent ones. The next run time is not in the list, so this is the place to check that a job is really scheduled.

<p align="center"><img src="assets/schedule.png" width="720" alt="AUT panel showing a daily schedule, the time until the next run and one failed run in the history" /></p>

### 3. What happened in that run?

Read the chat. Every run stays there with what the agent was asked, which tools it used and what it returned. A turn that broke is marked on its chat line. You can also just ask: "Why did this morning's run skip six orders?"

### 4. What did it make?

Open **BRW** to see the agent's workspace folder. You can open or download any file it saved there, such as a report or a CSV.

<p align="center"><img src="assets/workspace-files.png" width="720" alt="BRW panel listing report and CSV files in an agent's workspace folder" /></p>

### 5. What is it looking at right now?

Open **WEB** to watch its browser live. In the web app you can also click and type in the page yourself, which helps when a site asks for a one time code.

<p align="center"><img src="assets/live-browser.png" width="640" alt="Live browser view of a demo partner portal with sample click numbers" /></p>

### 6. Who else can see it?

Open **TEM** to invite someone by email to this one agent.

- **Read only** lets them follow the chats and files.
- **Read and write** lets them give it work, and it also lets them see its stored logins. Keep that level for people you would trust with those passwords.

<p align="center"><img src="assets/invite-teammate.png" width="360" alt="Invite teammate form with the read only and read and write choices" /></p>

On a team plan, the Owner and Admins can also open the workspaces of Managers and Members, see each person's usage and set spending limits.

### The rest of the bar

| Button | Open it to |
|---|---|
| **BRN** | Read or edit the agent's standing Rules, its Knowledge and its stored logins |
| **247** | Put a second agent on watch |
| **RET** | Set automatic retries |
| **CLN** | Make a copy, so you can test a change while the original keeps working |
| **BCK** | Restore an earlier version from an encrypted backup |
| **API** | Create a key for your own scripts, read only or read and write |
| **SET** | Rename the agent or switch the AI it runs on |

## Fix a failed run

Here is one failure from alert to fix. The agent checks parcel tracking pages every day at 7:15 a.m. and lists the parcels that have stopped moving. Today it broke partway through.

1. **Open the agent marked failed.** One of its chat lines is marked too. Open that line.
2. **Read the last steps before the error.** Find out whether the site was down, a login expired or the instructions did not cover a case.
3. **Fix the cause first if there is one.** Update an expired login in **BRN** under **Secrets**. If the instructions were unclear, correct them in the chat. If the site was simply slow, there is nothing to fix.
4. **Click "Simply retry"** on the error message in the web app. It tries the failed turn once more.
5. **Open WEB and watch the first minute.** You will see whether it gets past the point where it stopped.
6. **Check the file in BRW.** Compare a few rows with the source before you pass the list on.

<p align="center"><img src="assets/failed-run.png" width="660" alt="Failed run in a chat with the Simply retry button" /></p>

If an agent is busy with the wrong thing, use **Stop current agent run** in its chat, then tell it what to do instead.

> **Before you retry:** a retry can repeat work that was already done. For jobs that send emails, place orders or change records, check how far the first attempt got.

## Keep it from failing again

There are three levels of safety net. Start with the first and add the others only for jobs people wait on.

### Tell it what to do next time

Say it in chat or send a voice message from your phone. The agent saves lasting changes in its Rules and follows them from the next run.

<p align="center"><img src="assets/change-by-chat.png" width="420" alt="Example chat where the user asks for an email column and the agent confirms it starts tomorrow" /></p>

### Turn on automatic retries

Open **RET** and switch them on for that chat line. A failed turn is then tried again, up to the limit you set. If it still fails, the work can continue in a fresh context that carries the conversation with it.

### Add a supervisor

Retries only help when something raises an error. An agent can also stop halfway through a list with no error at all. A supervisor is a second agent that looks in from outside and gets the first one moving again.

<p align="center"><img src="assets/assign-supervisor.png" width="330" alt="Assign a supervisor dialog with Select existing and Create new" /></p>

1. Open the job's chat line, then **247**.
2. Choose **Create new**, or pick a supervisor you already have.
3. Write what to watch and what to do. You can paste this and change the names:

   ```text
   Check the Parcel check agent. If today's run failed, retry the turn that
   broke. If it stopped before the last order, tell it to carry on from the
   next one. If the list is complete, leave it alone. Write one line about
   what you found.
   ```

4. Set the first check and the gap, then start it. For a job that begins at 7:15, one check at 7:45 and then every 1440 minutes is enough.

Every check is a paid run, so match the gap to the deadline. A supervisor sees whether the work is moving. It does not judge whether the answers are right, so a person still needs to review the results.

## What works on the phone and what needs the web app

| Task | Phone app | Web app |
|---|---|---|
| See the list and read any chat | Yes | Yes |
| Get an alert when a run ends or fails | Yes | Use the phone app |
| Give work or change a job by text or voice | Yes | Yes |
| Watch the live browser | Yes | Yes |
| Click inside the live browser | No | Yes |
| Use the retry button on a failed run | No, but you can ask for another try in chat | Yes |
| Pause a schedule | No | Yes |

The phone is for noticing and asking. Save the repairs for the web app.

## A five minute morning check

This routine turns the app into an AI agent automation dashboard you can clear before your first meeting.

1. **Read the alerts** on your phone. Note anything that failed.
2. **Open the list** even if there were no alerts. Look for a failed agent, or one still working long after it should have finished.
3. **Open AUT for the jobs with a deadline today** and confirm that last night's run is there.
4. **Open one result in BRW** and check it by eye. Pick a different agent each day.
5. **Retry or correct** whatever broke, in the web app.

Once a month, open **TEM** and **API** on each agent and remove the people and keys that no longer need access.

## Add charts with the run board

Devoku shows runs inside each agent's chat and AUT panel, not as charts. If you want to see the last two weeks of every agent side by side, use the board in this repo. It is a plain web page that reads a CSV file on your own machine. It sends nothing anywhere and has nothing to install.

<p align="center"><img src="assets/run-board.png" width="820" alt="Agent run board with one failed agent, one late agent and three that are ok, using sample data" /></p>

### Try it with the sample log

```bash
git clone https://github.com/devoku-ai/ai-agent-dashboard
```

1. Open `index.html` in your browser.
2. Choose `examples/runs.csv`.
3. Set **As of** to 23 December 2026, 08:00, because the sample ends that morning.

You should see `1 failed, 1 late, 3 ok`.

### Why "late" matters

A run that crashes cannot write down that it crashed. The board treats silence as a warning. When an agent has added no row for one and a half times its normal gap, it is marked **late**, even if its last run went well. In the sample, Order sync has 10 good runs out of 10 and still needs a look, because nothing has arrived for two days.

### Use it with your own agents

Put the log in one agent's workspace folder, then add this to each agent's Rules in **BRN**. Agents on the same computer can open each other's files, so they can share one log.

```text
After every scheduled run, add one row to runs.csv in the shared log folder:
agent,started,status,every_minutes,note
- agent: your job name, spelled the same way every time
- started: when the run began, like 2026-12-23 07:15
- status: done, or failed if any part of the job was not finished
- every_minutes: the gap in your schedule, 1440 for daily
- note: a few words on the result, in quotes if it has a comma
Never change or remove older rows.
```

Tell each agent the full path of the folder. Download `runs.csv` from **BRW** when you want to look at it.

| Message on the board | Fix |
|---|---|
| `error: missing column: note` | Add the column name to the first row |
| `error: line 2: started must look like 2026-12-23 07:15` | Use that date format, in your local time |
| `error: line 2: status must be done or failed` | Use one of those two words |
| `error: line 2: every_minutes must be a whole number` | Write minutes, such as 60, or leave it empty for jobs with no schedule |

Developers can run the tests with `node --test`.

## When you need a different dashboard

- **Your agents run somewhere else.** The Devoku list covers agents on Devoku computers only. For agents in your own code, use a tracing tool that collects data from that code.
- **You need cost and error trends across dozens of agents.** Use an analytics or tracing tool. The run board here is meant for a handful.
- **A failure must wake someone up.** If you need on call rotations and escalation rules, keep a paging tool for that job.

## What it costs

The dashboard comes with every computer at no extra charge. Prices are in USD before VAT or sales tax for the Automatic region, checked on the [pricing page](https://www.devoku.com/pricing/) on 2026-12-23.

| Computer | Billed monthly | Included AI credits |
|---|---|---|
| Beginner | $39 a month | 10 a month |
| Pro | $99 a month | 20 a month |
| Beast | $199 a month | 30 a month |

You pay for the computer and not for each agent. Scheduled runs and supervisor checks use your AI credits, or your own key if you brought one. Extra credits cost $1 each.

You can try a Beginner computer free for 7 days with 3 credits. You add a card and pay $0. It renews at $39 a month unless you delete the computer under **Billing & credits** before the 7 days end.

[Start free trial](https://app.devoku.com/)

## FAQ

**Can I see all my AI agents in one place?**
Yes. Your own agents and the ones shared with you sit in one list, even when they run on different computers. Workspace search covers every chat, agent and computer you own.

**Can agents on different AIs share one dashboard?**
Yes. An agent on Claude Code and one on Devoku Jet sit in the same list with the same buttons.

**Do I need to know how to code?**
No. You set up, schedule and correct agents by chatting with them. The run board is optional.

**Can I build my own AI agent dashboard?**
Yes. Decide first which questions it must answer, then find where that data lives. On Devoku, a read only Agent key with External access turned on lets your script read one agent's chats and Brain. Start from `board.js` if a CSV log is enough.

**Does closing the app stop my agents?**
No. They run on the cloud computer, so you can close the app and your laptop. They stop when your plan ends, along with their schedules.

**What does idle mean?**
The agent is not working at the moment. That is normal between runs. If it should have been working, open AUT and check when it last ran.

## Related repositories

- [custom-ai-agents](https://github.com/devoku-ai/custom-ai-agents): set up an agent around your own process, step by step.
- [no-code-ai-agent-builder](https://github.com/devoku-ai/no-code-ai-agent-builder): score an agent job brief before you build.
- [always-on-ai-agents](https://github.com/devoku-ai/always-on-ai-agents): count the runs a laptop or VPS costs you.
- [agentic-ai-governance](https://github.com/devoku-ai/agentic-ai-governance): check an agent action log against a permission policy.
- [ai-group-chat](https://github.com/devoku-ai/ai-group-chat): tag an agent in a team group and watch it work there.

## Contributing

Pull requests are welcome. Useful ones include a log that the board reads wrongly, with a test, or a clearer way to explain a step.

## License

MIT
