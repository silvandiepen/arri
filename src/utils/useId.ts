let __idCounter = 0

export const useId = (prefix = 'id'): string => {
  __idCounter += 1
  let suffix = ''
  try {
    // Prefer stable random UUID slice when available
    // @ts-ignore
    suffix = (crypto?.randomUUID?.() || Math.random().toString(36)).slice(0, 8)
  } catch {
    suffix = Math.random().toString(36).slice(2, 10)
  }
  return `${prefix}-${__idCounter}-${suffix}`
}
