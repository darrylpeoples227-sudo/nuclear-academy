const BLOCKED_WORD_PATTERN = /\bmessage\b/i

export const BLOCKED_WORD_ERROR = 'That word is blocked by message moderation.'

export function containsBlockedWord(text: string) {
  return BLOCKED_WORD_PATTERN.test(text)
}

function isFutureDate(value: unknown) {
  if (typeof value !== 'string') return false
  const time = Date.parse(value)
  return Number.isFinite(time) && time > Date.now()
}

export function getChatRestriction(metadata: Record<string, unknown> | null | undefined): string | null {
  if (!metadata) return null
  if (metadata.status === 'banned' && (metadata.bannedUntil == null || isFutureDate(metadata.bannedUntil))) {
    return 'You are banned from community chat.'
  }
  if (isFutureDate(metadata.timeoutUntil)) {
    const until = new Date(metadata.timeoutUntil as string)
    return `You are timed out from chat until ${until.toUTCString()}.`
  }
  return null
}
