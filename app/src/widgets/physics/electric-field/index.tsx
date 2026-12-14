import { useReducer } from 'react'
import Controls from './Controls'
import { createExploration, explorationReducer, MODEL_LABELS } from './exploration'
import { Tex } from '../../../components/tex'
import FieldGraph from './FieldGraph'
import Teaching from './Teaching'
import './styles.css'

function GaussLaw() {
  return (
    <section className="panel law-panel" aria-labelledby="ef-law-heading">
      <h2 id="ef-law-heading">Gauss’s law</h2>
      <div className="equation">
        <Tex tex={"\\Phi_E=\\oiint_S\\mathbf E\\cdot d\\mathbf A=\\frac{Q_{\\mathrm{enc}}}{\\varepsilon_0}"} display />
      </div>
      <p className="small">The net electric flux through a closed surface equals the enclosed charge divided by the permittivity of free space, ε₀.</p>
    </section>
  )
}

// Readouts mirror the approved fixed example until live calculations are added.
function Results() {
  return (
    <aside className="results" aria-label="Observation results">
      <section className="panel results-panel">
        <div className="panel-head">
          <h2 data-step="4">Example at r = 1.5 m</h2>
        </div>
        <p className="small">Fixed solid-sphere example · Q = +1 nC, R = 1 m.</p>
        <p className="tag">Outside the charged object</p>
        <div className="metric">
          <p className="metric-label">Field magnitude</p>
          <div className="metric-value">3.994 <small>N/C</small>
          </div>
          <p className="direction">Direction: radially outward</p>
        </div>
        <div className="metric">
          <p className="metric-label">Enclosed charge</p>
          <div className="metric-value">+1.000 <small>nC</small>
          </div>
        </div>
        <div className="metric">
          <p className="metric-label">Electric flux</p>
          <div className="metric-value">+112.9 <small>N·m²/C</small>
          </div>
        </div>
      </section>
    </aside>
  )
}

export default function ElectricFieldExplorer() {
  const [state, dispatch] = useReducer(explorationReducer, undefined, createExploration)
  const { model } = state.models[state.selected]
  const polarity = model.charge.value === 0 ? 'zero charge' : model.charge.value > 0 ? 'positive charge' : 'negative charge'
  return (
    <main className="page ef-page">
      <div className="ef-container">
        <header className="compact-header">
          <div>
            <p className="eyebrow red">Physics · Electricity &amp; Magnetism</p>
            <h1><img className="page-title-mark" src="/favicon.ico" width="40" height="40" alt="" />
              <span>Electric Field &amp; Gauss’s Law</span>
            </h1>
            <p className="intro">Explore how symmetry connects a charge distribution to its electric field, enclosed charge, and flux.</p>
          </div></header>
        <div className="workspace">
          <GaussLaw />
          <Controls state={state} dispatch={dispatch} />
          <div className="center-stack">
            <section className="panel scene-panel" aria-labelledby="ef-scene-heading">
              <div className="panel-head">
                <h2 id="ef-scene-heading">Charge &amp; Gaussian surface</h2>
                <span className="tag">{MODEL_LABELS[state.selected]} · {polarity}</span>
              </div>
              <div className="ef-scene-blank" aria-hidden="true" />
            </section>
            <FieldGraph />
          </div>
          <Results />
        </div>
        <Teaching />
        <footer className="ef-preview-note">Parameter controls are active. Graph, results, and teaching content show the fixed solid-sphere example (Q = +1 nC, R = 1 m, r = 1.5 m).</footer>
      </div>
    </main>
  )
}
