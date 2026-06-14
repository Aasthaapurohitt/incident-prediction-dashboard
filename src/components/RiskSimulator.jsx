import React, { useState, useEffect } from 'react';
import { presetPRs } from '../data/mockData';
import { 
  Play, 
  CheckCircle2, 
  ShieldAlert, 
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Info
} from 'lucide-react';

export default function RiskSimulator() {
  const [selectedPrId, setSelectedPrId] = useState(presetPRs[0].id);
  const [customDiff, setCustomDiff] = useState(presetPRs[0].diff);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(true);
  
  // Results details state
  const [riskScore, setRiskScore] = useState(presetPRs[0].score);
  const [confidence, setConfidence] = useState(presetPRs[0].confidence);
  const [complexity, setComplexity] = useState(presetPRs[0].complexity);
  const [churn, setChurn] = useState(presetPRs[0].churn);
  const [defectBreakdown, setDefectBreakdown] = useState(presetPRs[0].defectBreakdown);
  const [mitigations, setMitigations] = useState(presetPRs[0].mitigations);

  // Sync state when PR templates are chosen
  const handlePresetSelect = (pr) => {
    setSelectedPrId(pr.id);
    setCustomDiff(pr.diff);
    setShowResults(false);
  };

  const handleRunAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate API analysis delay
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowResults(true);

      // Check if custom code has modifications from the preset, or if it matches a preset
      const matchingPreset = presetPRs.find(p => p.diff.trim() === customDiff.trim());
      
      if (matchingPreset) {
        setRiskScore(matchingPreset.score);
        setConfidence(matchingPreset.confidence);
        setComplexity(matchingPreset.complexity);
        setChurn(matchingPreset.churn);
        setDefectBreakdown(matchingPreset.defectBreakdown);
        setMitigations(matchingPreset.mitigations);
      } else {
        // Dynamically compute mock results for custom user code!
        const codeText = customDiff.toLowerCase();
        let score = 30; // base score
        let tags = [];
        let defects = [
          { name: "Logic Errors", percentage: 50 },
          { name: "Concurrency / Race Conditions", percentage: 10 },
          { name: "Memory Leaks", percentage: 10 },
          { name: "Security Vulnerabilities", percentage: 10 },
          { name: "Null Pointer Dereferences", percentage: 20 }
        ];

        // Custom code rules to make simulator feel alive!
        if (codeText.includes("thread") || codeText.includes("promise.all") || codeText.includes("async") && codeText.includes("await") && codeText.includes("for")) {
          score += 35;
          defects[1].percentage = 55;
          defects[0].percentage = 20;
          tags.push("Concurrency Risk: Nested async handles or parallel writes detected.");
        }
        if (codeText.includes("decode") || codeText.includes("jwt") || codeText.includes("password") || codeText.includes("eval") || codeText.includes("innerhtml")) {
          score += 25;
          defects[3].percentage = 50;
          defects[0].percentage = 20;
          tags.push("Security Risk: Check signature encryption validations.");
        }
        if (codeText.includes("leak") || codeText.includes("interval") || codeText.includes("cache") || codeText.includes("subscribe") || codeText.includes("addEventListener")) {
          score += 15;
          defects[2].percentage = 45;
          tags.push("Memory Footprint: Event listeners or intervals are not cleared properly.");
        }
        if (codeText.includes("null") || codeText.includes("undefined") || codeText.includes("split('.')") || codeText.includes("map(")) {
          score += 10;
          defects[4].percentage = 35;
          tags.push("Null Pointer: Property de-referencing lacks verification filters.");
        }

        // Clamp score
        score = Math.min(Math.max(score, 12), 95);
        
        let customConfidence = score > 75 ? "High" : score > 45 ? "Medium" : "High";
        
        setRiskScore(score);
        setConfidence(customConfidence);
        setComplexity("Medium (+4)");
        setChurn("Custom Code Editor");
        setDefectBreakdown(defects.sort((a,b) => b.percentage - a.percentage));
        
        if (tags.length === 0) {
          setMitigations([
            "LOW: Clean code structure. Basic logic controls verify successfully.",
            "RECOMMENDED: Set up unit tests covering edge inputs (e.g. empty arrays, null variables)."
          ]);
        } else {
          setMitigations([
            ...tags,
            "RECOMMENDED: Validate parameters and include centralized error catching boundary wrappers.",
            "RECOMMENDED: Run integration test simulations under load before merging to main."
          ]);
        }
      }
    }, 1500);
  };

  const handleReset = () => {
    setSelectedPrId(presetPRs[0].id);
    setCustomDiff(presetPRs[0].diff);
    setShowResults(true);
    setRiskScore(presetPRs[0].score);
    setConfidence(presetPRs[0].confidence);
    setComplexity(presetPRs[0].complexity);
    setChurn(presetPRs[0].churn);
    setDefectBreakdown(presetPRs[0].defectBreakdown);
    setMitigations(presetPRs[0].mitigations);
  };

  // SVG parameters for circular progress gauge
  const radius = 55;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (riskScore / 100) * circumference;

  // Colors dynamically mapping to risk scores
  const getRiskColor = (score) => {
    if (score >= 75) return 'rgb(239, 68, 68)'; // red
    if (score >= 45) return 'rgb(245, 158, 11)'; // orange
    return 'rgb(16, 185, 129)'; // green
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="simulator-layout">
        {/* Input Panel */}
        <div className="glass-card simulator-input-panel">
          <div className="card-header">
            <div>
              <h4 className="card-title">Pull Request Risk Simulator</h4>
              <span className="card-subtitle">Select a PR template or paste a diff to run static AI risk predictions</span>
            </div>
          </div>

          {/* PR Presets */}
          <div className="form-group">
            <span className="form-label">Templates</span>
            <div className="preset-selector">
              {presetPRs.map((pr) => (
                <button
                  key={pr.id}
                  className={`preset-pill ${selectedPrId === pr.id ? 'active' : ''}`}
                  onClick={() => handlePresetSelect(pr)}
                >
                  {pr.title}
                </button>
              ))}
              <button
                className={`preset-pill ${selectedPrId === 'custom' ? 'active' : ''}`}
                onClick={() => {
                  setSelectedPrId('custom');
                  setCustomDiff('');
                  setShowResults(false);
                }}
              >
                [Blank Editor]
              </button>
            </div>
          </div>

          {/* Code Editor */}
          <div className="form-group" style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="form-label">Git Code Diff / Source Code</span>
              {selectedPrId !== 'custom' && (
                <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-mono)' }}>
                  Read Only (Switch to Blank Editor to type)
                </span>
              )}
            </div>
            <textarea
              className="form-textarea"
              value={customDiff}
              onChange={(e) => {
                setSelectedPrId('custom');
                setCustomDiff(e.target.value);
                setShowResults(false);
              }}
              placeholder="Paste git diff output or standard functions here... E.g.
  async function test() {
    let bal = await getBalance();
    setBalance(bal + 10);
  }"
            />
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <button 
              className="btn btn-primary" 
              onClick={handleRunAnalysis} 
              disabled={isAnalyzing || !customDiff.trim()}
              style={{ flexGrow: 1 }}
            >
              {isAnalyzing ? (
                <>
                  <div className="typing-dots" style={{ padding: '0', background: 'transparent' }}>
                    <div className="typing-dot" style={{ backgroundColor: '#fff', width: '5px', height: '5px' }}></div>
                    <div className="typing-dot" style={{ backgroundColor: '#fff', width: '5px', height: '5px' }}></div>
                    <div className="typing-dot" style={{ backgroundColor: '#fff', width: '5px', height: '5px' }}></div>
                  </div>
                  Running Static Analysis...
                </>
              ) : (
                <>
                  <Play size={16} /> Run Risk Prediction
                </>
              )}
            </button>
            <button className="btn btn-secondary" onClick={handleReset} title="Reset to Template 1">
              <RotateCcw size={16} />
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="glass-card simulator-results-panel" style={{ justifyContent: showResults ? 'flex-start' : 'center', alignItems: showResults ? 'stretch' : 'center', minHeight: '100%' }}>
          {!showResults && !isAnalyzing ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'rgba(255, 255, 255, 0.4)' }}>
              <Sparkles size={48} style={{ color: 'hsl(var(--accent-purple))', opacity: 0.6, marginBottom: '1rem' }} />
              <h3>Awaiting Prediction Run</h3>
              <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', maxWidth: '300px', margin: '0.5rem auto 0' }}>
                Press "Run Risk Prediction" to feed the changes to the neural engine and obtain defect risks.
              </p>
            </div>
          ) : isAnalyzing ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div style={{ position: 'relative', width: '80px', height: '80px', margin: '0 auto 1.5rem' }}>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  border: '3px solid rgba(139, 92, 246, 0.1)',
                  borderTopColor: 'hsl(var(--accent-purple))',
                  animation: 'spin 1s linear infinite'
                }}></div>
                <div style={{
                  position: 'absolute',
                  top: '15%',
                  left: '15%',
                  width: '70%',
                  height: '70%',
                  borderRadius: '50%',
                  border: '3px solid rgba(6, 182, 212, 0.1)',
                  borderBottomColor: 'hsl(var(--accent-cyan))',
                  animation: 'spin 1.5s linear infinite reverse'
                }}></div>
              </div>
              <h3>Analyzing Code Signatures...</h3>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.5)', marginTop: '0.5rem', maxWidth: '280px', margin: '0.5rem auto 0' }}>
                Checking code block complexities, structural race risks, and matching templates against historical repository incident patterns.
              </p>
              <style dangerouslySetInnerHTML={{__html: `
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}} />
            </div>
          ) : (
            // Results Output View
            <div className="animate-fade-in" style={{ display: 'flex', flexSpread: 'column', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card-header" style={{ marginBottom: 0 }}>
                <div>
                  <h4 className="card-title">AI Analysis Report</h4>
                  <span className="card-subtitle">Neural weights estimate based on changes</span>
                </div>
              </div>

              {/* Score Gauge */}
              <div className="risk-gauge-container">
                <div className="radial-progress-wrapper">
                  <svg className="radial-svg">
                    <circle className="radial-circle-bg" cx="70" cy="70" r={radius} />
                    <circle 
                      className="radial-circle-val" 
                      cx="70" 
                      cy="70" 
                      r={radius} 
                      stroke={getRiskColor(riskScore)}
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                    />
                  </svg>
                  <div className="radial-value-label">
                    <span className="radial-val-num" style={{ color: getRiskColor(riskScore) }}>{riskScore}%</span>
                    <span className="radial-val-lbl">Bug Risk</span>
                  </div>
                </div>
              </div>

              {/* General Stats Grid */}
              <div className="results-stats">
                <div className="stat-item">
                  <span className="stat-lbl">Confidence</span>
                  <span className="stat-val" style={{
                    color: confidence === 'High' ? 'hsl(var(--color-success))' : 'hsl(var(--color-warning))'
                  }}>{confidence}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-lbl">Complexity Chg</span>
                  <span className="stat-val">{complexity}</span>
                </div>
              </div>

              {/* Defect Probability Bars */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  Defect Category Probabilities <Info size={12} style={{ color: 'rgba(255,255,255,0.4)' }} />
                </span>
                <div className="defect-list">
                  {defectBreakdown.map((item) => (
                    <div key={item.name} className="defect-item">
                      <div className="defect-meta">
                        <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem' }}>{item.name}</span>
                        <span style={{ fontSize: '0.75rem' }}>{item.percentage}%</span>
                      </div>
                      <div className="defect-bar-bg">
                        <div 
                          className="defect-bar-fill" 
                          style={{ 
                            width: `${item.percentage}%`,
                            background: getRiskColor(riskScore)
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mitigations Panel */}
              <div className="recommendations-box" style={{ background: riskScore >= 75 ? 'rgba(239, 68, 68, 0.04)' : riskScore >= 45 ? 'rgba(245, 158, 11, 0.03)' : 'rgba(16, 185, 129, 0.03)', borderColor: riskScore >= 75 ? 'rgba(239, 68, 68, 0.15)' : riskScore >= 45 ? 'rgba(245, 158, 11, 0.15)' : 'rgba(16, 185, 129, 0.15)' }}>
                <div className="recommendations-title" style={{ color: getRiskColor(riskScore) }}>
                  {riskScore >= 75 ? <ShieldAlert size={16} /> : <CheckCircle2 size={16} />}
                  AI Mitigations & Action Plan
                </div>
                <ul style={{ paddingLeft: '1.2rem', fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.7)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {mitigations.map((item, index) => (
                    <li key={index} style={{
                      color: item.startsWith('CRITICAL:') ? 'hsl(var(--color-danger))' : 
                             item.startsWith('HIGH:') ? 'hsl(var(--color-warning))' : 
                             'rgba(255, 255, 255, 0.8)'
                    }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
