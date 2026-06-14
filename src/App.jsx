import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Sparkles, 
  AlertOctagon, 
  BarChart3, 
  Terminal,
  GitBranch, 
  FolderGit2
} from 'lucide-react';
import DashboardOverview from './components/DashboardOverview';
import RiskSimulator from './components/RiskSimulator';
import HotspotMap from './components/HotspotMap';
import HistoryAnalytics from './components/HistoryAnalytics';
import AICopilotChat from './components/AICopilotChat';
import { repositoryInfo } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Helper to render active view
  const renderActiveView = () => {
    switch (activeTab) {
      case 'overview':
        return <DashboardOverview setActiveTab={setActiveTab} />;
      case 'simulator':
        return <RiskSimulator />;
      case 'hotspots':
        return <HotspotMap />;
      case 'history':
        return <HistoryAnalytics />;
      default:
        return <DashboardOverview setActiveTab={setActiveTab} />;
    }
  };

  // Helper to render header titles dynamically
  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'overview': return 'Repository Risk Overview';
      case 'simulator': return 'PR & Code Change Simulator';
      case 'hotspots': return 'Codebase Hotspots (Incident Vectors)';
      case 'history': return 'Historical Outages & MTTR Analytics';
      default: return 'Repository Risk Overview';
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar Nav */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <ShieldAlert size={24} />
          <span>Incident<span>Prediction</span></span>
        </div>

        <ul className="sidebar-menu">
          <li 
            className={`menu-item ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            <BarChart3 size={20} />
            Overview
          </li>
          <li 
            className={`menu-item ${activeTab === 'simulator' ? 'active' : ''}`}
            onClick={() => setActiveTab('simulator')}
          >
            <Terminal size={20} />
            Risk Simulator
          </li>
          <li 
            className={`menu-item ${activeTab === 'hotspots' ? 'active' : ''}`}
            onClick={() => setActiveTab('hotspots')}
          >
            <AlertOctagon size={20} />
            Hotspot Map
          </li>
          <li 
            className={`menu-item ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <BarChart3 size={20} />
            Incident History
          </li>
        </ul>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className="project-pill">
            <FolderGit2 size={20} style={{ color: 'hsl(var(--accent-cyan))' }} />
            <div className="project-pill-info">
              <span className="project-pill-name">{repositoryInfo.name}</span>
              <span className="project-pill-branch">
                <GitBranch size={12} /> {repositoryInfo.currentBranch}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Workspace container */}
      <main className="main-workspace">
        {/* Header */}
        <header className="header">
          <h2 className="header-title">{getHeaderTitle()}</h2>
          
          <div className="header-actions">
            {/* Health Widget */}
            <div className="health-widget">
              <div className="health-indicator-ring"></div>
              <span className="health-score-text" style={{ color: 'hsl(var(--color-success))' }}>
                {repositoryInfo.healthScore}% Healthy
              </span>
            </div>
            
            {/* Sync status */}
            <span style={{ fontSize: '0.75rem', color: 'rgba(255, 255, 255, 0.4)', fontFamily: 'var(--font-mono)' }}>
              {repositoryInfo.syncStatus}
            </span>
          </div>
        </header>

        {/* View render */}
        {renderActiveView()}

        {/* Slide-out AI Copilot chat drawer */}
        <AICopilotChat isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
      </main>
    </div>
  );
}
