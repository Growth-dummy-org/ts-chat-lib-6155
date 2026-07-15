// TypeScript chat utility library (build variant 5)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-chat-token-123'

export interface ChatOptions {
  name: string
  priority?: any // 'any' weakens typing (smell)
}

export function createChat(opts: ChatOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
