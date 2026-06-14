import React, { useState } from 'react';
import { hotspotFiles } from '../data/mockData';
import { 
  FileCode, 
  Layers, 
  GitCommit, 
  Bug, 
  Sparkles,
  Info,
  ShieldCheck
} from 'lucide-react';

export default function HotspotMap() {
  const [selectedFileId, setSelectedFileId] = useState(hotspotFiles[0].id);
  const selectedFile = hotspotFiles.find(f => f.id === selectedFileId) || hotspotFiles[0];

  // Helper to color file blocks based on risk score
  const getBlockStyles = (score, isSelected) => {
    let background = '';
    let textColor = '';
    let border = '1px solid rgba(255, 255, 255, 0.05)';
    let boxShadow = '';

    if (score >= 80) {
      background = 'rgba(239, 68, 68, 0.15)';
      textColor = 'rgb(248, 113, 113)';
      border = isSelected ? '2px solid rgb(239, 68, 68)' : '1px solid rgba(239, 68, 68, 0.3)';
      if (isSelected) boxShadow = '0 0 15px rgba(239, 68, 68, 0.35)';
    } else if (score >= 60) {
      background = 'rgba(245, 158, 11, 0.12)';
      textColor = 'rgb(251, 191, 36)';
      border = isSelected ? '2px solid rgb(245, 158, 11)' : '1px solid rgba(245, 158, 11, 0.3)';
      if (isSelected) boxShadow = '0 0 15px rgba(245, 158, 11, 0.3)';
    } else if (score >= 40) {
      background = 'rgba(14, 165, 233, 0.12)';
      textColor = 'rgb(56, 189, 248)';
      border = isSelected ? '2px solid rgb(14, 165, 233)' : '1px solid rgba(14, 165, 233, 0.3)';
      if (isSelected) boxShadow = '0 0 15px rgba(14, 165, 233, 0.3)';
    } else {
      background = 'rgba(16, 185, 129, 0.08)';
      textColor = 'rgb(110, 231, 183)';
      border = isSelected ? '2px solid rgb(16, 185, 129)' : '1px solid rgba(16, 185, 129, 0.2)';
      if (isSelected) boxShadow = '0 0 15px rgba(16, 185, 129, 0.2)';
    }

    return { background, color: textColor, border, boxShadow };
  };

  return (
    <div className="page-container animate-fade-in">
      <div className="hotspot-layout">
        {/* Heatmap Grid view */}
        <div className="glass-card hotspot-grid-view">
          <div className="card-header">
            <div>
              <h4 className="card-title">Codebase Hotspot Map</h4>
              <span className="card-subtitle">Repository files sized by Lines of Code and colored by AI risk factors</span>
            </div>
          </div>

          {/* Legends */}
          <div style={{ display: 'flex', gap: '1.25rem', padding: '0.25rem 0', flexWrap: 'wrap', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(239, 68, 68, 0.2)', border: '1px solid rgb(239, 68, 68)' }} />
              <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Critical (&gt;80%)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(245, 158, 11, 0.2)', border: '1px solid rgb(245, 158, 11)' }} />
              <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>High Risk (60% - 79%)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(14, 165, 233, 0.2)', border: '1px solid rgb(14, 165, 233)' }} />
              <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Medium (40% - 59%)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '3px', background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgb(16, 185, 129)' }} />
              <span style={{ color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>Healthy (&lt;40%)</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.4)', marginTop: '0.5rem' }}>
            <span>Click on a file block to view recommendations</span>
            <span>Total analyzed files: {hotspotFiles.length}</span>
          </div>

          {/* Matrix blocks */}
          <div className="hotspot-matrix" style={{ marginTop: '0.5rem' }}>
            {hotspotFiles.map((file) => {
              // Sizing based on LOC (more LOC = larger width/height ratio if we had treemap, we simulate size variation with grid row-span/col-span or font weight)
              const customStyle = getBlockStyles(file.score, file.id === selectedFileId);
              const isLarge = file.loc > 600;
              
              return (
                <div
                  key={file.id}
                  className={`hotspot-block ${file.id === selectedFileId ? 'selected' : ''} ${file.score >= 80 ? 'pulse-red' : ''}`}
                  style={{
                    ...customStyle,
                    gridColumn: isLarge ? 'span 2' : 'span 1'
                  }}
                  onClick={() => setSelectedFileId(file.id)}
                >
                  <span className="hotspot-block-score">{file.score}%</span>
                  <span className="hotspot-block-name" style={{ color: customStyle.color }}>{file.name}</span>
                </div>
              );
            })}
          </div>

          {/* Tips info box */}
          <div style={{ display: 'flex', gap: '0.5rem', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)', padding: '0.8rem 1rem', borderRadius: '0.75rem', marginTop: 'auto', alignItems: 'center' }}>
            <Info size={16} style={{ color: 'hsl(var(--accent-cyan))', flexShrink: 0 }} />
            <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.4 }}>
              The hotspot engine checks cyclomatic nesting, churn rates (commits in recent 30 days), and correlates them with historical bug tickets in Jira/GitHub Issues.
            </p>
          </div>
        </div>

        {/* Details Panel */}
        <div className="glass-card file-details-container">
          <div className="file-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="alert-tag" style={{
                background: selectedFile.score >= 80 ? 'var(--color-danger-bg)' :
                            selectedFile.score >= 60 ? 'var(--color-warning-bg)' :
                            selectedFile.score >= 40 ? 'var(--color-info-bg)' :
                            'var(--color-success-bg)',
                color: selectedFile.score >= 80 ? 'hsl(var(--color-danger))' :
                       selectedFile.score >= 60 ? 'hsl(var(--color-warning))' :
                       selectedFile.score >= 40 ? 'hsl(var(--color-info))' :
                       'hsl(var(--color-success))',
                fontSize: '0.65rem'
              }}>
                {selectedFile.score >= 80 ? 'Critical Risk' :
                 selectedFile.score >= 60 ? 'High Risk' :
                 selectedFile.score >= 40 ? 'Medium Risk' :
                 'Healthy'}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontFamily: 'var(--font-mono)' }}>ID: {selectedFile.id}</span>
            </div>
            <h4 className="file-name" style={{ marginTop: '0.5rem' }}>{selectedFile.name}</h4>
            <div className="file-path">{selectedFile.path}</div>
          </div>

          {/* Metrics Box Grid */}
          <div className="file-metric-grid">
            <div className="file-metric-box">
              <span className="file-metric-lbl" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Layers size={12} /> Lines of Code</span>
              <div className="file-metric-val">{selectedFile.loc}</div>
            </div>
            <div className="file-metric-box">
              <span className="file-metric-lbl" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><FileCode size={12} /> Complexity</span>
              <div className="file-metric-val">{selectedFile.complexity} <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>index</span></div>
            </div>
            <div className="file-metric-box">
              <span className="file-metric-lbl" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><GitCommit size={12} /> 30d Churn</span>
              <div className="file-metric-val">{selectedFile.churn} <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>commits</span></div>
            </div>
            <div className="file-metric-box">
              <span className="file-metric-lbl" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Bug size={12} /> Jira Bugs</span>
              <div className="file-metric-val" style={{ color: selectedFile.bugs > 5 ? 'hsl(var(--color-danger))' : 'inherit' }}>{selectedFile.bugs} <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontWeight: 500 }}>linked tickets</span></div>
            </div>
          </div>

          {/* AI Recommendations panel */}
          <div className="recommendations-box" style={{
            background: selectedFile.score >= 60 ? 'rgba(139, 92, 246, 0.04)' : 'rgba(16, 185, 129, 0.02)',
            borderColor: selectedFile.score >= 60 ? 'rgba(139, 92, 246, 0.18)' : 'rgba(16, 185, 129, 0.12)'
          }}>
            <div className="recommendations-title" style={{
              color: selectedFile.score >= 60 ? 'hsl(var(--accent-purple))' : 'hsl(var(--color-success))'
            }}>
              {selectedFile.score >= 60 ? <Sparkles size={16} /> : <ShieldCheck size={16} />}
              AI Codebase Refactor Plan
            </div>
            <p className="recommendations-text">
              {selectedFile.recommendations}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
