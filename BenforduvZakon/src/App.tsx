import { useState } from 'react'
import { countFirstDigits, parseCsv } from './benford'
import Chart from './Chart'

function App() {
  const [text, setText] = useState('')
  const [column, setColumn] = useState(0)

  // první řádek je hlavička, zbytek jsou data
  const rows = parseCsv(text)
  let header: string[] = []
  let dataRows: string[][] = []
  if (rows.length > 0) {
    header = rows[0]
    dataRows = rows.slice(1)
  }

  // hodnoty z vybraného sloupce
  const values: string[] = []
  for (const row of dataRows) {
    if (column < row.length) {
      values.push(row[column])
    }
  }

  const counts = countFirstDigits(values)

  let total = 0
  for (const count of counts) {
    total += count
  }

  // podíly 0–1 pro číslice 1–9
  const observed: number[] = []
  for (const count of counts) {
    if (total > 0) {
      observed.push(count / total)
    } else {
      observed.push(0)
    }
  }

  return (
    <main>
      <h1>Benfordův zákon</h1>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Sem vložte CSV"
      />

      {header.length > 0 && (
        <p>
          Sloupec:{' '}
          <select
            value={column}
            onChange={(e) => setColumn(Number(e.target.value))}>
            {header.map((name, i) => (
              <option key={i} value={i}>
                {name}
              </option>
            ))}
          </select>{' '}
          (čísel: {total})
        </p>
      )}

      {total > 0 && <Chart observed={observed} />}
    </main>
  )
}

export default App
