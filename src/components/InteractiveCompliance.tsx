import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, CheckCircle, AlertTriangle, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

interface AssessmentResult {
  title: string;
  sections: string[];
  noticePeriod: string;
  description: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  checklist: string[];
}

export default function InteractiveCompliance() {
  const [projectType, setProjectType] = useState<string>('');
  const [proximity, setProximity] = useState<string>('');
  const [depth, setDepth] = useState<string>('');
  const [isCalculated, setIsCalculated] = useState<boolean>(false);

  const handleCalculate = () => {
    if (projectType && proximity && depth) {
      setIsCalculated(true);
    }
  };

  const handleReset = () => {
    setProjectType('');
    setProximity('');
    setDepth('');
    setIsCalculated(false);
  };

  const getResult = (): AssessmentResult => {
    // 1. Excavation (Section 6)
    if (proximity === 'within3m' || (proximity === 'between3n6' && depth === 'deeper')) {
      return {
        title: 'Section 6 - Excavations & Foundations',
        sections: ['Section 6(1) or Section 6(2) of the Party Wall etc. Act 1996'],
        noticePeriod: '1 Month before physical commencement',
        riskLevel: 'High',
        description: 'Your project falls under Section 6 of the Act due to the close proximity and depth of excavation. You must serve a formal 3m or 6m Excavation Notice accompanied by detailed foundation cross-sections showing the relationship between your new foundations and those of the adjacent properties.',
        checklist: [
          'Serve a statutory Section 6 Notice with detailed engineering profiles',
          'Conduct a comprehensive structural pre-commencement survey (Schedule of Condition)',
          'Select a qualified independent surveyor or coordinate a joint Agreed Surveyor',
          'Ensure the works do not cause lateral or vertical soil movement under adjoining structures'
        ]
      };
    }

    // 2. Loft or Chimney breast (Section 2)
    if (projectType === 'loft' || projectType === 'internal') {
      return {
        title: 'Section 2 - Existing Party Structure Alterations',
        sections: ['Section 2(2)(f), 2(2)(g), and 2(2)(h) of the Party Wall etc. Act 1996'],
        noticePeriod: '2 Months before physical commencement',
        riskLevel: 'Medium',
        description: 'Cutting into shared chimney breasts, placing steel beams (RSJs) into the shared party wall for loft conversions, or thickening/raising shared brickwork directly triggers Section 2 of the Act. You hold a statutory right to perform these works, but only after serving valid notice.',
        checklist: [
          'Serve a detailed Section 2 Notice 2 months prior to work starting',
          'Identify the exact location of shared structural beams and brick supports',
          'Draft a condition log of the neighbour’s plasterwork to safeguard against structural damage disputes',
          'Verify that fire-proofing and acoustic partitioning meet UK Building Regulations'
        ]
      };
    }

    // 3. Extension near boundary (Section 1)
    if (projectType === 'extension' && proximity === 'boundaryLine') {
      return {
        title: 'Section 1 - New Wall on the Boundary Line',
        sections: ['Section 1(2) or Section 1(5) of the Party Wall etc. Act 1996'],
        noticePeriod: '1 Month before physical commencement',
        riskLevel: 'High',
        description: 'Building a new brick wall directly on, astride, or adjacent to the boundary line triggers Section 1. If you wish to build astride (on both sides) you must secure the neighbour’s explicit written consent. If they refuse, you must build entirely on your own side of the line, but you still require a Section 1 Notice.',
        checklist: [
          'Serve a Section 1 Notice at least 1 month before laying foundations',
          'Provide architectural layouts showing boundary line projection',
          'Request written permission if structural footings or gutters need to trespass across the boundary line',
          'Record pre-existing structures near the garden line'
        ]
      };
    }

    // 4. Default / Boundary Wall repair
    return {
      title: 'Section 2(2)(b) - Boundary Wall Repairs & Maintenance',
      sections: ['Section 2(2)(b) and Section 11 of the Party Wall etc. Act 1996'],
      noticePeriod: '2 Months before physical commencement',
      riskLevel: 'Medium',
      description: 'Repairing, raising, demolishing, or rebuilding shared boundary brickwork or retaining garden structures is covered by Section 2. The cost of such works can be shared proportionately between co-owners if the repairs are necessitated by natural decay rather than a single owner’s specific improvements.',
      checklist: [
        'Serve a Section 2 Notice highlighting structural decay or repair requirements',
        'Agree on proportional cost distribution based on usage and historic benefit',
        'Conduct photographic alignment recording along the boundary line',
        'Ensure access rights to the adjoining land are legally secured for execution'
      ]
    };
  };

  const result = isCalculated ? getResult() : null;

  return (
    <section id="compliance-checker" className="py-24 bg-brand-slate border-y border-brand-gold/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-brand-gold">
            ONLINE STATUTORY SELF-ASSESSMENT
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-blue tracking-tight">
            Party Wall Compliance Quick-Check
          </h2>
          <div className="h-0.5 w-16 bg-brand-gold mx-auto my-4" />
          <p className="font-sans text-slate-600 font-light leading-relaxed text-sm sm:text-base">
            Find out instantly if your planned construction works fall under the jurisdiction of the Party Wall etc. Act 1996, which notice periods apply, and what statutory steps are required to safeguard your project.
          </p>
        </div>

        {/* Checker Core Card */}
        <div className="bg-white rounded-sm border border-slate-200 shadow-xl overflow-hidden max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Input Side */}
            <div className="lg:col-span-6 p-6 sm:p-10 space-y-8 border-b lg:border-b-0 lg:border-r border-slate-200">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-brand-blue flex items-center space-x-2">
                <ShieldCheck className="h-6 w-6 text-brand-gold" />
                <span>Specify Project Parameters</span>
              </h3>
              
              <div className="space-y-6">
                {/* 1. Project Type */}
                <div className="space-y-2">
                  <label className="font-sans text-xs font-semibold text-brand-blue uppercase tracking-wider block">
                    1. Proposed Building Works:
                  </label>
                  <select
                    id="checker-project-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    disabled={isCalculated}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:bg-white transition-all"
                  >
                    <option value="">-- Select Planned Construction --</option>
                    <option value="loft">Loft Conversion (inserting steel beams/cutting party wall)</option>
                    <option value="extension">Rear/Side Extension (building near or astride garden boundary)</option>
                    <option value="basement">Basement excavation or underpinning</option>
                    <option value="internal">Internal remodeling (removing chimney breast or shared walls)</option>
                    <option value="boundary">Repairing or raising shared brickwork / boundary walls</option>
                  </select>
                </div>

                {/* 2. Proximity */}
                <div className="space-y-2">
                  <label className="font-sans text-xs font-semibold text-brand-blue uppercase tracking-wider block">
                    2. Distance to nearest neighboring structure:
                  </label>
                  <select
                    id="checker-proximity"
                    value={proximity}
                    onChange={(e) => setProximity(e.target.value)}
                    disabled={isCalculated}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:bg-white transition-all"
                  >
                    <option value="">-- Select Distance --</option>
                    <option value="within3m">Within 3 metres (highly common for terraced/semi-detached)</option>
                    <option value="between3n6">Between 3 and 6 metres away</option>
                    <option value="greater6m">Greater than 6 metres away</option>
                    <option value="boundaryLine">Directly on the physical boundary line</option>
                  </select>
                </div>

                {/* 3. Depth */}
                <div className="space-y-2">
                  <label className="font-sans text-xs font-semibold text-brand-blue uppercase tracking-wider block">
                    3. Excavation depth relative to neighbour's footings:
                  </label>
                  <select
                    id="checker-depth"
                    value={depth}
                    onChange={(e) => setDepth(e.target.value)}
                    disabled={isCalculated}
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-brand-gold focus:bg-white transition-all"
                  >
                    <option value="">-- Select Depth Context --</option>
                    <option value="deeper">Deeper than their existing foundations (basements, major footings)</option>
                    <option value="shallower">Same level, shallower, or NO excavation planned (loft/internal only)</option>
                  </select>
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 flex items-center space-x-4">
                {!isCalculated ? (
                  <button
                    id="checker-btn-submit"
                    onClick={handleCalculate}
                    disabled={!projectType || !proximity || !depth}
                    className="flex-1 bg-brand-blue hover:bg-brand-navy-light text-brand-gold disabled:bg-slate-200 disabled:text-slate-400 font-sans font-bold text-xs uppercase tracking-wider py-4 px-6 rounded-sm transition-all duration-300 text-center cursor-pointer"
                  >
                    Verify Statutory Status
                  </button>
                ) : (
                  <button
                    id="checker-btn-reset"
                    onClick={handleReset}
                    className="flex-1 bg-brand-slate hover:bg-slate-200 text-brand-blue border border-slate-300 font-sans font-bold text-xs uppercase tracking-wider py-4 px-6 rounded-sm transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <RefreshCw className="h-4 w-4" />
                    <span>Run Another Check</span>
                  </button>
                )}
              </div>
            </div>

            {/* Results Side */}
            <div className="lg:col-span-6 p-6 sm:p-10 bg-brand-cream/40 flex flex-col justify-center min-h-[400px]">
              <AnimatePresence mode="wait">
                {!isCalculated ? (
                  <motion.div
                    key="intro"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center space-y-4"
                  >
                    <HelpCircle className="h-12 w-12 text-brand-gold mx-auto opacity-85" />
                    <h4 className="font-display text-xl font-semibold text-brand-blue">
                      Awaiting Project Inputs
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                      Select your planned work type, proximity to your neighbour's walls, and depth context. Our analyzer will identify your legal responsibilities under the Party Wall Act 1996.
                    </p>
                    <div className="inline-block bg-brand-gold/10 text-brand-gold border border-brand-gold/20 rounded-full px-4 py-1 text-[11px] font-mono tracking-wide uppercase font-semibold">
                      Instant Compliance Mapping
                    </div>
                  </motion.div>
                ) : (
                  result && (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, scale: 0.98 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      className="space-y-6"
                    >
                      {/* Risk Badge */}
                      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                        <span className="font-mono text-xs font-bold tracking-widest text-brand-gold uppercase">
                          STATUTORY CLASSIFICATION
                        </span>
                        <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase font-sans ${
                          result.riskLevel === 'High' ? 'bg-red-50 text-red-600 border border-red-100' : 'bg-amber-50 text-amber-600 border border-amber-100'
                        }`}>
                          Risk Index: {result.riskLevel}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-display text-xl sm:text-2xl font-bold text-brand-blue">
                          {result.title}
                        </h4>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {result.sections.map((sect, i) => (
                            <span key={i} className="bg-brand-blue text-white text-[10px] font-mono font-medium px-2.5 py-0.5 rounded-full">
                              {sect}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white p-4 rounded border border-brand-gold/20 space-y-2.5">
                        <div className="flex items-center space-x-2 text-xs font-bold text-brand-blue uppercase font-sans">
                          <AlertTriangle className="h-4 w-4 text-brand-gold" />
                          <span>Required Notice Period:</span>
                        </div>
                        <p className="font-mono text-sm text-brand-blue font-bold">
                          {result.noticePeriod}
                        </p>
                        <p className="font-sans text-xs text-slate-500 font-light leading-relaxed">
                          {result.description}
                        </p>
                      </div>

                      {/* Checklist */}
                      <div className="space-y-2">
                        <span className="font-sans text-xs font-bold text-brand-blue uppercase tracking-wider block">
                          Statutory Steps Checklist:
                        </span>
                        <ul className="space-y-2">
                          {result.checklist.map((item, idx) => (
                            <li key={idx} className="flex items-start space-x-2 text-xs text-slate-600 font-sans">
                              <CheckCircle className="h-4 w-4 text-brand-gold flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Action trigger */}
                      <div className="pt-4">
                        <button
                          onClick={() => {
                            const element = document.getElementById('contact-section');
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth' });
                            }
                          }}
                          className="w-full flex items-center justify-between bg-brand-gold hover:bg-brand-gold-dark text-brand-blue font-sans font-bold text-xs uppercase tracking-wider py-4 px-6 rounded-sm transition-all"
                        >
                          <span>Request My Free Statutory Consultation</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  )
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
