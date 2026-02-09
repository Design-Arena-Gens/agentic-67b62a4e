const processSteps = [
  {
    title: "Feedstock Conditioning",
    description:
      "Hydrotreated propylene feed is preheated and passed through a dual-stage filtration skid to remove trace metals and polymeric residues that could foul the catalyst bed."
  },
  {
    title: "Syngas Preparation",
    description:
      "High-purity carbon monoxide and hydrogen streams are blended inline using mass flow control valves that regulate stoichiometry within ±0.5% to sustain optimal hydroformylation kinetics."
  },
  {
    title: "Reactive Conversion",
    description:
      "The conditioned feed and syngas enter a multi-tubular fixed-bed reactor loaded with a tailored phosphine-modified rhodium catalyst. Exothermic heat is managed through counter-current thermal oil loops."
  },
  {
    title: "Product Separation",
    description:
      "Downstream, a staged distillation train separates normal and iso-aldehydes, unreacted propylene, and solvent. Recycle streams are monitored for water content to prevent catalyst deactivation."
  },
  {
    title: "Catalyst and Solvent Recovery",
    description:
      "A liquid-liquid extraction system recovers the homogeneous catalyst complex. Automated solvent polishing keeps ligand concentration within the design window."
  },
  {
    title: "Polishing and Packaging",
    description:
      "Final aldehyde products undergo activated carbon treatment and are transferred to nitrogen-blanketed storage prior to loading for downstream oxo alcohol synthesis."
  }
];

const keyBenefits = [
  {
    title: "Higher Throughput Efficiency",
    detail:
      "Integrated reactor temperature profiling and adaptive flow control increase space-time yield by up to 12% compared to conventional oxo trains."
  },
  {
    title: "Intrinsic Safety Controls",
    detail:
      "Redundant SIL-2 instrumentation, automated vent relief, and continuous hydrocarbon leak detection mitigate overpressure and runaway scenarios."
  },
  {
    title: "Environmental Stewardship",
    detail:
      "Closed-loop solvent management and selective purge treatment cut VOC emissions below 30 mg/Nm³, supporting ISO 14001 programs."
  },
  {
    title: "Operational Reliability",
    detail:
      "Modular reactor internals and predictive maintenance analytics maintain 98.5% availability across multi-year operating campaigns."
  },
  {
    title: "Cost-Effective Performance",
    detail:
      "Optimized catalyst turnover and energy integration reduce overall operating cost by 8–10% while sustaining premium aldehyde quality indices."
  }
];

const applications = [
  {
    title: "Oxo Alcohol Production",
    detail:
      "Feeds downstream plasticizer and surfactant manufacturing facilities requiring consistent linear aldehyde supply."
  },
  {
    title: "Specialty Chemical Intermediates",
    detail:
      "Supports custom aldehyde derivatives for high-performance coatings, agrochemical actives, and lubricant additives."
  },
  {
    title: "Performance Polymers",
    detail:
      "Provides controlled iso-aldehyde streams used in precision polyol and resin synthesis where branching ratios are critical."
  },
  {
    title: "Hydrocarbon Blending",
    detail:
      "Produces tailored C4–C10 aldehydes suited for fragrance, flavor, and solvent applications in bulk blending operations."
  }
];

const highlights = [
  {
    title: "Advanced Instrumentation",
    detail:
      "Multivariable Coriolis metering and laser-based gas analyzers validate syngas composition in real time, preventing off-spec conversion."
  },
  {
    title: "Model Predictive Control",
    detail:
      "Closed-loop MPC maintains reactor conditions within narrow envelopes to balance conversion, selectivity, and catalyst longevity."
  },
  {
    title: "Digital Twin Integration",
    detail:
      "Continuous historian data feeds a process digital twin, enabling scenario analysis, debottlenecking studies, and operator training."
  },
  {
    title: "Comprehensive Diagnostics",
    detail:
      "Inline FTIR and GC systems verify aldehyde speciation, while automated alarm rationalization reduces nuisance alarms by 40%."
  }
];

export default function Page() {
  return (
    <main>
      <div className="page">
        <section className="hero">
          <p className="subheading">Advanced Oxo-Synthesis Process (ASOP)</p>
          <h1>Selective Hydroformylation Platform for Precision Aldehyde Production</h1>
          <p>
            The Advanced Oxo-Synthesis Process combines high-activity homogeneous catalysis with
            intelligent instrumentation to deliver linear and branched aldehydes tailored to
            downstream specifications. Designed for continuous operation, ASOP integrates process
            safety, digital diagnostics, and energy efficiency for world-scale plants.
          </p>
          <p>
            Engineered for enterprise chemical producers, the platform offers a scalable, auditable,
            and compliance-ready pathway from propylene feedstock to finished aldehydes with
            enhanced selectivity and uptime.
          </p>
        </section>

        <section>
          <p className="subheading">Process Overview</p>
          <h2 className="section-heading">Closed-Loop Hydroformylation with Integrated Catalyst Recovery</h2>
          <div className="grid-two">
            <p>
              ASOP utilizes a rhodium-based catalyst system operating at moderate pressures to
              selectively convert olefin feedstocks into aldehyde intermediates. Tight reaction
              envelope control is achieved through distributed temperature sensing and adaptive
              syngas ratio management. Downstream, solvent regeneration and catalyst recapture
              modules maintain peak catalytic activity while minimizing consumable losses.
            </p>
            <div className="placeholder">
              <strong>Process Diagram Placeholder</strong>
              <span>
                Insert high-resolution schematic illustrating feed conditioning, reactor system,
                separation train, and catalyst recovery loop.
              </span>
            </div>
          </div>
        </section>

        <section>
          <p className="subheading">Process Workflow</p>
          <h2 className="section-heading">From Feed Conditioning to Product Polishing</h2>
          <div className="process-steps">
            {processSteps.map((step) => (
              <div key={step.title} className="step-card">
                <strong>{step.title}</strong>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="subheading">Key Benefits</p>
          <h2 className="section-heading">Quantifiable Advantages Across the Asset Lifecycle</h2>
          <div className="benefits-grid">
            {keyBenefits.map((benefit) => (
              <div key={benefit.title} className="benefit-card">
                <h3>{benefit.title}</h3>
                <p>{benefit.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="subheading">Applications & Industries</p>
          <h2 className="section-heading">Versatile Fit for Downstream Chemical Value Chains</h2>
          <div className="applications-grid">
            {applications.map((application) => (
              <div key={application.title} className="application-card">
                <h3>{application.title}</h3>
                <p>{application.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <p className="subheading">Technical Solution Highlights</p>
          <h2 className="section-heading">Instrumentation, Control, and Analytics at Every Node</h2>
          <div className="highlights-grid">
            {highlights.map((highlight) => (
              <div key={highlight.title} className="highlight-card">
                <h3>{highlight.title}</h3>
                <p>{highlight.detail}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="cta">
          <h2>Engage Our Process Experts</h2>
          <p>
            Schedule a technical consultation to evaluate integration scenarios, review performance
            benchmarks, and map tailored deployment roadmaps for your production assets.
          </p>
          <div className="cta-actions">
            <button className="cta-button">Request Engineering Consultation</button>
            <button className="cta-button secondary">Download Technical Data Package</button>
          </div>
        </section>
      </div>
    </main>
  );
}
