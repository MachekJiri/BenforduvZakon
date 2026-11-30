export const BENFORD: number[] = []
for (let d = 1; d <= 9; d++) {
  BENFORD.push(Math.log10(1 + 1 / d))
}

export function parseCsv(text: string): string[][] {
  const lines = text.split('\n')

  let delimiter = ','
  if (lines[0].includes(';')) {
    delimiter = ';'
  }

  const rows: string[][] = []
  for (const line of lines) {
    if (line.trim() === '') {
      continue
    }
    const cells = line.split(delimiter)
    rows.push(cells)
  }
  return rows
}

export function firstDigit(value: string): number | null {
  const cleaned = value.replace(/\s/g, '')

  const isNumber = /^-?[\d.,]+$/.test(cleaned)
  if (!isNumber) {
    return null
  }

  for (const ch of cleaned) {
    if (ch >= '1' && ch <= '9') {
      return Number(ch)
    }
  }
  return null
}

export function countFirstDigits(values: string[]): number[] {
  const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0]
  for (const value of values) {
    const digit = firstDigit(value)
    if (digit !== null) {
      counts[digit - 1]++
    }
  }
  return counts
}
