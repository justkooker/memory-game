export const formatLogDate = (dateField: string | null): string => {
  if (!dateField) return '—'
  try {
    const date = new Date(dateField)
    return new Intl.DateTimeFormat('ru-RU', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  } catch (e) {
    return '—'
  }
}
