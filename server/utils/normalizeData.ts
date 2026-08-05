export function normalizeDate(pubDate?: string): string {
  if (!pubDate) {
    return ''
  }

  const date = new Date(pubDate)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  return date.toISOString()
}