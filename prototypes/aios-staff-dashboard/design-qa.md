# Design QA

final result: passed

## Reference

- Selected generated concept: dark Slack-like AIOS workspace with department tree, staff avatars, theme toggle, chat, training upload, task/report tabs, and mission-control bottom strip.

## Checks

- Layout matches the selected direction: left business-unit rail, nested departments, staff directory, main role workspace, chat center, context panel, bottom dashboard strip.
- Default dark mode renders correctly.
- Light mode toggle works.
- Staff selection changes the main role, avatar, duties, focus, and chat speaker.
- Chat send works.
- Staff chat now responds to common operator intent instead of always returning a generic receipt.
- Staff chat calls the local AIOS bridge and writes chat memory to Obsidian when the bridge is online.
- Execution-style staff chat requests now create AIOS work orders in Obsidian.
- Work order runner exists in preview mode by default via `npm run run-work-order -- '<work order path>'`.
- Obsidian bridge status renders in the top bar.
- Verified: asking Nina "what is the plan for today" returns a CiteAgentic / Development plan with today's tasks.
- Verified: asking Maya what she is working on today returns CiteAgentic / Marketing tasks, with Development / QA work shown only as dependencies.
- Verified: asking Maya "what are you working on today Maya" through the browser returned tasks from `AIOS/Staff/CiteAgentic/Maya Collins.md`.
- Verified: correction-style messages are appended to the selected staff member's Obsidian memory.
- Chat file attachment works and posts a file chip into the conversation.
- Chat composer includes a microphone button for speech-to-text.
- `Cmd/Ctrl+Shift+M` is wired as the speech-to-text shortcut.
- Avatar change control is present and accepts image files.
- Training, Tasks, and Reports tabs render distinct working states.
- Visual direction was revised closer to mock number one: AIOS brand rail, New Task CTA, top search/operator controls, purple active states, profile metrics, and right dashboard/calendar.
- Browser-local persistence added for theme, messages, tasks, avatar changes, and activity.
- Search filters staff across business units, departments, names, and roles.
- New Task modal creates scheduled tasks for the selected staff member.
- Dashboard, Calendar, and Analytics navigation views render and switch correctly.
- Task rows can be marked completed.
- Build passes with `npm run build`.

## Notes

- This is now a local interactive prototype plus a first AIOS bridge. Chat messages, correction notes, action requests, and attachment metadata can persist to Obsidian.
- Actual attached file contents are not copied into Obsidian yet; only their names/metadata are recorded.
- The bridge now creates work orders under `AIOS/Work Orders`, and the local runner can hand them to Codex when invoked with `--run`. The next real integration step is an in-dashboard Run/Approve workflow with visible job status.
