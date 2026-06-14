import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { 
  Activity, 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  TrendingUp, 
  TrendingDown, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { repositoryInfo, recentAlerts, historicalTrends } from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function DashboardOverview({ setActiveTab }) {
  // Chart configuration
  const chartData = {
    labels: historicalTrends.labels,
    datasets: [
      {
        label: 'Actual Incidents',
        data: historicalTrends.actual,
        borderColor: 'rgb(6, 182, 212)',
        backgroundColor: 'rgba(6, 182, 212, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        pointBackgroundColor: 'rgb(6, 182, 212)',
        pointHoverRadius: 6,
        spanGaps: true
      },
      {
        label: 'AI Predicted Incidents',
        data: historicalTrends.predicted,
        borderColor: 'rgb(139, 92, 246)',
        backgroundColor: 'rgba(139, 92, 246, 0.05)',
        fill: true,
        tension: 0.4,
        borderWidth: 2,
        borderDash: [5, 5],
        pointBackgroundColor: 'rgb(139, 92, 246)',
        pointHoverRadius: 6
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: 'rgba(255, 255, 255, 0.7)',
          font: {
            family: 'Outfit',
            size: 12
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 15, 20, 0.95)',
        titleColor: '#fff',
        bodyColor: 'rgba(255, 255, 255, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 10,
        titleFont: { family: 'Outfit' },
        bodyFont: { family: 'Inter' }
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.03)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
          font: {
            family: 'Outfit'
          }
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.03)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
          font: {
            family: 'Outfit'
          },
          stepSize: 1
        },
        min: 0
      }
    }
  };

  return (
    <div className="page-container animate-fade-in">
      {/* Top Banner Alert / Welcome */}
      <div className="glass-card" style={{ padding: '1.25rem 1.5rem', background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.08) 0%, rgba(6, 182, 212, 0.03) 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'rgba(139, 92, 246, 0.2)', padding: '0.5rem', borderRadius: '8px', color: '#a78bfa' }}>
              <Sparkles size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff' }}>AI Incident Copilot Engine Active</h3>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.6)', marginTop: '0.1rem' }}>
                Analyzing branch <code style={{ color: '#a78bfa', background: 'rgba(0,0,0,0.3)', padding: '0.05rem 0.25rem', fontSize: '0.75rem' }}>{repositoryInfo.currentBranch}</code>. Code quality metrics are stable.
              </p>
            </div>
          </div>
          <button className="btn btn-secondary" onClick={() => setActiveTab('simulator')} style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
            Run Change Simulator <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid-cols-4">
        {/* Health Score */}
        <div className="glass-card interactive">
          <div className="kpi-card">
            <div className="kpi-icon-wrapper success">
              <Activity size={24} />
            </div>
            <div className="kpi-info">
              <span className="kpi-value">{repositoryInfo.healthScore}%</span>
              <span className="kpi-label">Repo Health Score</span>
            </div>
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
            <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Target Health: &gt;80%</span>
            <span style={{ color: 'hsl(var(--color-success))', fontWeight: 600 }}>Stable</span>
          </div>
        </div>

        {/* Predicted Incidents */}
        <div className="glass-card interactive">
          <div className="kpi-card">
            <div className="kpi-icon-wrapper purple">
              <ShieldAlert size={24} />
            </div>
            <div className="kpi-info">
              <span className="kpi-value">{repositoryInfo.predictedIncidents30d}</span>
              <span className="kpi-label">Est. Bugs (Next 30 Days)</span>
            </div>
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
            <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Confidence: 94%</span>
            <span className="kpi-trend up">
              <TrendingUp size={12} /> Low risk
            </span>
          </div>
        </div>

        {/* Active Hotspots */}
        <div className="glass-card interactive" onClick={() => setActiveTab('hotspots')} style={{ cursor: 'pointer' }}>
          <div className="kpi-card">
            <div className="kpi-icon-wrapper danger">
              <AlertTriangle size={24} />
            </div>
            <div className="kpi-info">
              <span className="kpi-value">{repositoryInfo.activeHotspotsCount}</span>
              <span className="kpi-label">Active Hotspot Files</span>
            </div>
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
            <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Files flagged &gt;65% risk</span>
            <span style={{ color: 'hsl(var(--color-danger))', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              Refactor needed
            </span>
          </div>
        </div>

        {/* MTTR */}
        <div className="glass-card interactive">
          <div className="kpi-card">
            <div className="kpi-icon-wrapper cyan">
              <Clock size={24} />
            </div>
            <div className="kpi-info">
              <span className="kpi-value">{repositoryInfo.meanTimeToResolveHours}h</span>
              <span className="kpi-label">Mean Time to Resolve</span>
            </div>
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem' }}>
            <span style={{ color: 'rgba(255, 255, 255, 0.4)' }}>Prev: 5.4 hours</span>
            <span className="kpi-trend down">
              <TrendingDown size={12} /> {repositoryInfo.mttrTrend}
            </span>
          </div>
        </div>
      </div>

      {/* Main Charts & Feed Section */}
      <div className="grid-cols-3">
        {/* Risk Trend Chart */}
        <div className="glass-card" style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column' }}>
          <div className="card-header">
            <div>
              <h4 className="card-title">Incident Rate & Predictions</h4>
              <span className="card-subtitle">AI prediction threshold compared to actual production outages</span>
            </div>
          </div>
          <div style={{ flexGrow: 1, minHeight: '300px', position: 'relative' }}>
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Real-time Alerts Feed */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="card-header">
            <div>
              <h4 className="card-title">Real-Time Risk Alerts</h4>
              <span className="card-subtitle">Active structural risks in branch</span>
            </div>
          </div>
          <div className="alert-list">
            {recentAlerts.map((alert) => (
              <div key={alert.id} className="alert-item">
                <div className="alert-icon" style={{
                  color: alert.risk === 'high' ? 'hsl(var(--color-danger))' :
                         alert.risk === 'medium' ? 'hsl(var(--color-warning))' :
                         'hsl(var(--color-info))'
                }}>
                  {alert.risk === 'high' ? <ShieldAlert size={16} className="pulse-red" style={{ borderRadius: '50%' }} /> : 
                   alert.risk === 'medium' ? <AlertTriangle size={16} /> : 
                   <Activity size={16} />}
                </div>
                <div className="alert-content">
                  <div className="alert-msg">{alert.message}</div>
                  <div className="alert-meta">
                    <span className={`alert-tag ${alert.risk}`}>{alert.risk}</span>
                    <span>{alert.time}</span>
                    <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>•</span>
                    <span>{alert.module}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
