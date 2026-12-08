import { WidgetShell, MetricsDisplay } from '../../../components/widget'
import { Tex } from '../../../components/tex'
import './styles.css'

function Controls() {
  return (
    <section className="panel" aria-labelledby="ef-controls-heading">
      <h2 className="h5 ef-panel-heading" id="ef-controls-heading">Set up the distribution</h2>
      <p className="ef-note" id="ef-controls-note">Controls are shown as a preview and will be enabled in a later phase.</p>
      <fieldset disabled aria-describedby="ef-controls-note" className="ef-controls">
        <legend className="sr-only">Distribution and observation settings</legend>
        <div className="ef-control-group">
          <label className="label" htmlFor="ef-distribution">Charge distribution</label>
          <select className="select" id="ef-distribution" defaultValue="sphere">
            <option value="sphere">Solid sphere</option>
            <option value="shell">Thin spherical shell</option>
            <option value="cylinder">Infinite solid cylinder</option>
            <option value="slab">Infinite slab</option>
          </select>
        </div>
        <div className="ef-control-group">
          <p className="eyebrow">Object properties</p>
          <label className="label" htmlFor="ef-density">Volume charge density (nC/m³)</label>
          <input className="input" id="ef-density" type="number" defaultValue="1" />
          <label className="label" htmlFor="ef-radius">Object radius (m)</label>
          <input className="input" id="ef-radius" type="number" defaultValue="1" min="0.1" step="0.1" />
          <p className="ef-note">Resizing will keep charge density fixed.</p>
        </div>
        <div className="ef-control-group">
          <p className="eyebrow">Gaussian surface</p>
          <label className="label" htmlFor="ef-distance">Observation distance (m)</label>
          <input className="input" id="ef-distance" type="number" defaultValue="1.5" min="0" step="0.1" />
        </div>
        <div className="ef-control-group">
          <p className="eyebrow">View</p>
          <label className="checkbox"><input type="checkbox" defaultChecked /> <span>Electric field arrows</span></label>
          <label className="checkbox"><input type="checkbox" defaultChecked /> <span>Gaussian surface</span></label>
          <label className="checkbox"><input type="checkbox" defaultChecked /> <span>Charge signs (+ / −)</span></label>
          <label className="checkbox"><input type="checkbox" /> <span>Cutaway</span></label>
        </div>
        <div className="ef-actions">
          <button className="btn btn--outline" type="button">Reset view</button>
          <button className="btn btn--ghost" type="button">Reset all</button>
        </div>
      </fieldset>
    </section>
  )
}

function Results() {
  return (
    <>
      <section className="panel" aria-labelledby="ef-results-heading">
        <h2 className="h5 ef-panel-heading" id="ef-results-heading">At the observation point</h2>
        <p className="ef-note">Calculated results will appear here.</p>
        <MetricsDisplay className="ef-metrics" metrics={[
          { label: 'Field magnitude', value: '—', note: 'N/C' },
          { label: 'Enclosed charge', value: '—', note: 'C' },
          { label: 'Electric flux', value: '—', note: 'N·m²/C' },
        ]} />
      </section>
      <section className="panel" aria-labelledby="ef-law-heading">
        <h2 className="h5 ef-panel-heading" id="ef-law-heading">Gauss’s law</h2>
        <div className="ef-equation"><Tex tex={'\\oiint_S \\mathbf{E}\\cdot d\\mathbf{A} = \\frac{Q_{\\mathrm{enc}}}{\\varepsilon_0}'} display /></div>
        <p className="ef-note">The net electric flux through a closed surface equals its enclosed charge divided by the permittivity of free space.</p>
        <p className="ef-note">Step-by-step derivations and student prompts will be added in a later phase.</p>
      </section>
    </>
  )
}

export default function ElectricFieldExplorer() {
  return (
    <main className="page ef-page">
      <div className="container container--wide">
        <header className="ef-header">
          <p className="eyebrow ef-eyebrow">Physics · Electricity &amp; Magnetism</p>
          <h1 className="h1">Electric Field &amp; Gauss’s Law</h1>
          <p className="ef-intro">Connect a uniform charge distribution to its enclosed charge, electric flux, and field inside and outside the object.</p>
          <p className="ef-preview-note"><strong>Layout preview</strong> · The interactive scene, graph, and calculations are coming in later phases.</p>
        </header>
        <WidgetShell className="ef-shell" controls={<Controls />} info={<Results />}>
          <section className="panel" aria-labelledby="ef-scene-heading">
            <h2 className="h5 ef-panel-heading" id="ef-scene-heading">Charge &amp; Gaussian surface</h2>
            <div className="ef-placeholder ef-scene-placeholder">
              <p className="h5">3D exploration space</p>
              <p>Rotate the object, reveal its interior, and inspect the field with an adjustable Gaussian surface.</p>
              <span className="ef-note">Interactive visualization coming in a later phase.</span>
            </div>
            <ul className="ef-legend" aria-label="Planned diagram colors">
              <li><span className="ef-legend-line ef-legend-line--field" aria-hidden="true" />Electric field</li>
              <li><span className="ef-legend-line ef-legend-line--surface" aria-hidden="true" />Gaussian surface</li>
              <li><span className="ef-legend-object" aria-hidden="true">±</span>Charged object</li>
            </ul>
          </section>
          <section className="panel" aria-labelledby="ef-graph-heading">
            <h2 className="h5 ef-panel-heading" id="ef-graph-heading">Field magnitude vs. distance</h2>
            <div className="ef-placeholder ef-graph-placeholder">
              <p>The field graph will connect observation distance to field magnitude and mark the object’s boundary.</p>
              <span className="ef-note">Graph and selection controls coming in a later phase.</span>
            </div>
          </section>
        </WidgetShell>
      </div>
    </main>
  )
}
