<p align="center"><img src="plugins/sidebar-toggle/.claude-plugin/icon.png" width="128" alt="Claude Mods icon"></p>

# Claude Mods

Small mods for the Claude desktop app, by Gabriel Bacha. A mod changes how Claude's interface behaves: here, a row of buttons and slash commands that change the Code tab's sidebar. This repository is a marketplace, so every mod in it installs with one command.

Page on Mindful Apps: [mindfulapps.xyz/claude-mods](https://mindfulapps.xyz/claude-mods/?utm_source=github&utm_medium=referral&utm_campaign=claude_mods&utm_content=readme_header)

## Mods

| Mod | What it does | Works in |
| --- | --- | --- |
| [`sidebar-toggle`](#sidebar-toggle) | Switches the Code-tab sidebar between Folders, Recent, Status, Date and Oldest first. | Claude desktop app, Code tab |

## Install

In a terminal session of Claude Code, type:

```
/plugin install sidebar-toggle --marketplace gabrielbacha/Claude-Mods
```

Press `y` to add the marketplace, then pick the user scope. From a shell, the same thing is:

```sh
claude plugin install sidebar-toggle --marketplace gabrielbacha/Claude-Mods
```

In the desktop app, `/plugin` does not run. Click **+** next to the prompt box, then **Plugins**, then **Add marketplace**, enter `gabrielbacha/Claude-Mods`, and add the plugin. A mod installed at the user scope from a terminal also loads in the desktop app's local Code sessions.

To remove it: `claude plugin uninstall sidebar-toggle`.

## sidebar-toggle

Adds one row above the prompt in the desktop app:

`Sidebar  [Folders] [Recent] [Status] [Date]  │  [Oldest first]`

| Button | Command | Sidebar shows |
| --- | --- | --- |
| Folders | `/folders` | Sessions grouped by folder, newest first |
| Recent | `/recent` | One flat list, newest first |
| Status | `/by-status` | Sessions grouped by status: needs input, working, unread, idle. This is the closest thing to an unread view. |
| Date | `/by-date` | Sessions grouped by date, newest first |
| Oldest first | `/oldest` | Keeps the current grouping and puts the oldest sessions first |

Each button shows a short toast with the view it switched to. The four view buttons reset the order to newest first.

**Limits.** The mod works through the desktop app's own sidebar settings, the same Group and sort menu you can open by hand. It does not restyle the sidebar. Those settings belong to the app and can change in an update, and a sidebar that lacks one of them may ignore it. The row is drawn only in the desktop app. Pinned sessions and your own sections keep their place whatever the view.

## What `sidebar-toggle` runs, calls and sends

- **Hooks.** At session start it registers five slash commands (`/folders`, `/recent`, `/by-status`, `/by-date`, `/oldest`). It answers each command with one call, and it draws one row of buttons above the prompt in the desktop app. When a session starts or the app connects, it asks the app to redraw that row. It does not see or change your prompts, messages, tool calls or tool results.
- **The only call it makes.** When you press a button or run a command, it calls one tool, `set_view`, on the Claude desktop app's own sidebar server (`ccd_sidebar`). It passes only `group_by`, `sort_by` and `ascending`. Nothing else is called. The call is written as fixed text in `plugins/sidebar-toggle/hooks/register.tsx`.
- **What it sends and where.** Nothing leaves your computer. It makes no network requests, fetches nothing, runs no programs and reads or writes no files. It shows a short toast with the name of the view it switched to.

## License

MIT. See [LICENSE](LICENSE).

More apps and tools by Gabriel: [Mindful Apps](https://mindfulapps.xyz/?utm_source=github&utm_medium=referral&utm_campaign=claude_mods&utm_content=readme_footer).
