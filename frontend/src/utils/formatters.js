export function formatCurrency(amount) {
  const num = Number(amount) || 0
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(num)
}

export function getScoreVariant(score) {
  const value = Number(score) || 0
  if (value >= 80) return 'primary'
  if (value >= 50) return 'lavender'
  return 'danger'
}

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'CL'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function formatShortDate(dateInput) {
  if (!dateInput) return ''
  if (typeof dateInput === 'string' && !/^\d{4}-\d{2}-\d{2}/.test(dateInput)) {
    return dateInput
  }
  const date = new Date(dateInput)
  if (Number.isNaN(date.getTime())) return String(dateInput)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function formatMonthDay(dateInput) {
  if (!dateInput) return ''
  if (typeof dateInput === 'string' && !/^\d{4}-\d{2}-\d{2}/.test(dateInput)) {
    return dateInput
  }
  const date = new Date(dateInput)
  if (Number.isNaN(date.getTime())) return String(dateInput)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function generateId(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`
}

export function exportToCsv(filename, headers, rows) {
  const escape = (cell) => {
    const str = String(cell ?? '')
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`
    }
    return str
  }
  const csv = [
    headers.map(escape).join(','),
    ...rows.map((row) => row.map(escape).join(',')),
  ].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.setAttribute('download', filename)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
