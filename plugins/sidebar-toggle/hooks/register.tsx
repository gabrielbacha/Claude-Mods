import type { EngineInterface, Register } from 'claude-code'

const VIEWS = {
  folders: { label: 'Folders', args: { group_by: 'project', sort_by: 'recency', ascending: false } },
  recent: { label: 'Recent', args: { group_by: 'none', sort_by: 'recency', ascending: false } },
  status: { label: 'Status', args: { group_by: 'state', sort_by: 'recency', ascending: false } },
  date: { label: 'Date', args: { group_by: 'date', sort_by: 'recency', ascending: false } },
  // Keeps whatever grouping is on; only flips the order.
  oldest: { label: 'Oldest first', args: { sort_by: 'recency', ascending: true } },
} as const

type ViewName = keyof typeof VIEWS

async function apply($: EngineInterface, name: ViewName): Promise<string> {
  const view = VIEWS[name]
  try {
    const result = await $.mcp.call('ccd_sidebar', 'set_view', { ...view.args })
    if (result.isError) {
      $.ui.toast(`Sidebar: could not switch to ${view.label}`)
      return `Could not switch the sidebar to ${view.label}.`
    }
    $.ui.toast(`Sidebar: ${view.label}`)
    return `Sidebar now shows ${view.label}.`
  } catch (error) {
    $.ui.toast(`Sidebar: ${view.label} failed`)
    return `Could not reach the sidebar (${String(error)}).`
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'folders', description: 'Sidebar: group sessions by folder' })
    await $.command.register({ name: 'recent', description: 'Sidebar: flat list, most recent first' })
    await $.command.register({ name: 'by-status', description: 'Sidebar: group sessions by status (unread, needs input, ...)' })
    await $.command.register({ name: 'by-date', description: 'Sidebar: group sessions by date' })
    await $.command.register({ name: 'oldest', description: 'Sidebar: oldest sessions first' })
    $.ui.invalidate('ui.render')

    return next(e)
  })

  // The app can ask for the row before it is ready and keep the empty answer,
  // so ask it to draw again when it connects.
  on('session.attach', async ($, e, next) => {
    const attached = await next(e)
    $.ui.invalidate('ui.render')

    return attached
  })

  on('command.run', { command: 'folders' }, async $ => ({ text: await apply($, 'folders') }))
  on('command.run', { command: 'recent' }, async $ => ({ text: await apply($, 'recent') }))
  on('command.run', { command: 'by-status' }, async $ => ({ text: await apply($, 'status') }))
  on('command.run', { command: 'by-date' }, async $ => ({ text: await apply($, 'date') }))
  on('command.run', { command: 'oldest' }, async $ => ({ text: await apply($, 'oldest') }))

  on('ui.render', { component: 'AbovePrompt' }, ($, e, next) => {
    if (e.surface !== 'desktop') {
      return next(e)
    }

    const { Box, Button, Text } = $.ui.resolve(e)

    return (
      <Box>
        <Text dimColor>Sidebar </Text>
        <Button key="folders" label="Folders" onPress={() => void apply($, 'folders')} />
        <Text> </Text>
        <Button key="recent" label="Recent" onPress={() => void apply($, 'recent')} />
        <Text> </Text>
        <Button key="status" label="Status" onPress={() => void apply($, 'status')} />
        <Text> </Text>
        <Button key="date" label="Date" onPress={() => void apply($, 'date')} />
        <Text dimColor>  │  </Text>
        <Button key="oldest" label="Oldest first" onPress={() => void apply($, 'oldest')} />
      </Box>
    )
  })
}
