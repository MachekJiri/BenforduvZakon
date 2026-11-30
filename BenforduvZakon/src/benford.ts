// Očekávané podíly podle Benfordova zákona: P(d) = log10(1 + 1/d)
export const BENFORD: number[] = []
for (let d = 1; d <= 9; d++) {
  BENFORD.push(Math.log10(1 + 1 / d))
}

// Rozdělí text na řádky a buňky. Oddělovač je středník, nebo čárka.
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

// Vrátí první číslici 1–9 z hodnoty, nebo null, pokud hodnota není číslo
export function firstDigit(value: string): number | null {
  // odstraníme mezery, např. "1 234,50" -> "1234,50"
  const cleaned = value.replace(/\s/g, '')

  // povolená je jen volitelná mínus a pak číslice, tečky a čárky
  const isNumber = /^-?[\d.,]+$/.test(cleaned)
  if (!isNumber) {
    return null
  }

  // první číslice, která není nula (u 0,05 je to 5)
  for (const ch of cleaned) {
    if (ch >= '1' && ch <= '9') {
      return Number(ch)
    }
  }
  return null
}

// Spočítá, kolikrát hodnoty začínají číslicemi 1–9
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
