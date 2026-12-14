export function safeJoinUrl(baseUrl: string | undefined, url: string): string {
  if (!baseUrl) {
    return url
  }

  if (/^https?:\/\//i.test(url)) {
    return url
  }

  if (/^https?:\/\//i.test(baseUrl)) {
    return new URL(url, baseUrl).toString()
  }

  return `${baseUrl.replace(/\/+$/, '')}/${url.replace(/^\/+/, '')}`
}
