# Prototype Instructions

Run the local server yourself and open the preview in the in-app browser. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

## Current Prototype Direction

- Use the premium dark Slack-like AIOS interface from the first concept.
- Include the denser mission-control bottom panel from the third concept.
- Business units must contain departments before staff: Marketing, Development, Content, Sales / Partnerships, QA, Finance.
- Staff should use realistic face avatars and the user must be able to change each face.
- Chat must allow file attachments for staff training.
- Include a top dark/light mode toggle.
- Composer must include a microphone button for speech-to-text with `Cmd/Ctrl+Shift+M` as the shortcut.
- Visual direction should stay close to mock number one: dark AIOS workspace, left navigation rail, New Task button, search/operator top bar, purple active staff states, right dashboard/calendar panel.
- Staff memory, domain knowledge, role knowledge, corrections, accounts, codebase locations, and durable training data belong in Obsidian at `/Users/kapilarora/Documents/Obsidian Vault/OS-Kaps`, not in React source.
- The frontend should call the local AIOS bridge at `/api/chat` and `/api/action`; browser `localStorage` is only for UI state such as theme, messages, selected staff, and temporary visual state.
- Staff should be treated as role-specialized operators over the same Codex / AIOS core, not limited chatbots. Execution-style requests should create Obsidian work orders with required capabilities, blockers, and approval gates.
- Work orders can be previewed or executed through `npm run run-work-order -- '<work order path>'`; add `--run` only when the operator intentionally wants Codex execution.
- Never create publishable social/carousel images with Python, Pillow, canvas, SVG placeholders, or other hand-drawn programmatic fallbacks. Kapil expects GPT Image quality like the successful images created yesterday. If the image model/API is unavailable, stop at brief/copy/prompt and report the blocker.
