import { BENFORD } from './benford'

type Props = {
  observed: number[] // podíly 0–1 pro číslice 1–9
}

const MAX_HEIGHT = 250 // výška nejvyššího sloupce v px

// Pro každou číslici dva divy vedle sebe: Benfordův zákon a vložená data
export default function Chart({ observed }: Props) {
  const max = Math.max(...observed, ...BENFORD)

  const digits = []
  for (let i = 0; i < 9; i++) {
    const benfordHeight = (BENFORD[i] / max) * MAX_HEIGHT
    const dataHeight = (observed[i] / max) * MAX_HEIGHT
    const benfordPercent = (BENFORD[i] * 100).toFixed(1)
    const dataPercent = (observed[i] * 100).toFixed(1)
    
    digits.push(
      <div key={i} className="digit">
        <div className="bars">
          <div
            className="bar benford"
            style={{ height: benfordHeight }}
            title={`Benford: ${benfordPercent} %`}
          />
          <div
            className="bar data"
            style={{ height: dataHeight }}
            title={`Data: ${dataPercent} %`}
          />
        </div>
        <div>{i + 1}</div>
      </div>,
    )
  }

  return (
    <div>
      <div className="chart">{digits}</div>
      <div className="legend">
        <span>
          <i className="benford" /> Benfordův zákon
        </span>
        <span>
          <i className="data" /> Vložené hodnoty
        </span>
      </div>
    </div>
  )
}
