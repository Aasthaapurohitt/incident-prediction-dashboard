import React from 'react';
import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';
import { defectCategories, resolutionTimes } from '../data/mockData';
import { 
  History, 
  HelpCircle, 
  Calendar, 
  ShieldAlert, 
  Cpu, 
  Users,
  Compass
} from 'lucide-react';

ChartJS.register(
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

export default function HistoryAnalytics() {
  
  // Doughnut Chart Data
  const doughnutData = {
    labels: defectCategories.labels,
    datasets: [
      {
        data: defectCategories.percentages,
        backgroundColor: defectCategories.colors,
        borderColor: 'rgba(9, 9, 11, 0.8)',
        borderWidth: 2,
        hoverOffset: 6
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: 'rgba(255, 255, 255, 0.7)',
          font: {
            family: 'Outfit',
            size: 11
          },
          padding: 15
        }
      },
      tooltip: {
        backgroundColor: 'rgba(15, 15, 20, 0.95)',
        titleColor: '#fff',
        bodyColor: 'rgba(255, 255, 255, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: function(context) {
            return ` ${context.label}: ${context.raw}% of all bugs`;
          }
        }
      }
    }
  };

  // Bar Chart Data
  const barData = {
    labels: resolutionTimes.modules,
    datasets: [
      {
        label: 'Average MTTR (Hours)',
        data: resolutionTimes.avgHours,
        backgroundColor: 'rgba(6, 182, 212, 0.4)',
        borderColor: 'rgb(6, 182, 212)',
        borderWidth: 1.5,
        borderRadius: 6,
        hoverBackgroundColor: 'rgba(6, 182, 212, 0.6)'
      }
    ]
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(15, 15, 20, 0.95)',
        titleColor: '#fff',
        bodyColor: 'rgba(255, 255, 255, 0.8)',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        padding: 10
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.02)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
          font: { family: 'Outfit', size: 10 }
        }
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.03)'
        },
        ticks: {
          color: 'rgba(255, 255, 255, 0.5)',
          font: { family: 'Outfit' }
        },
        title: {
          display: true,
          text: 'Hours',
          color: 'rgba(255, 255, 255, 0.3)',
          font: { family: 'Outfit' }
        }
      }
    }
  };

  return (
    <div className="page-container animate-fade-in">
      {/* Overview Charts */}
      <div className="grid-cols-2">
        {/* Doughnut Chart card */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', minHeight: '340px' }}>
          <div className="card-header">
            <div>
              <h4 className="card-title">Historical Defect Distribution</h4>
              <span className="card-subtitle">All bugs categorized by root cause triggers (last 90 days)</span>
            </div>
          </div>
          <div style={{ flexGrow: 1, position: 'relative', minHeight: '220px' }}>
            <Doughnut data={doughnutData} options={doughnutOptions} />
          </div>
        </div>

        {/* Bar Chart card */}
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', minHeight: '340px' }}>
          <div className="card-header">
            <div>
              <h4 className="card-title">Mean Resolution Time (MTTR) by Module</h4>
              <span className="card-subtitle">Hours required from incident detection to deployment of fix</span>
            </div>
          </div>
          <div style={{ flexGrow: 1, position: 'relative', minHeight: '220px' }}>
            <Bar data={barData} options={barOptions} />
          </div>
        </div>
      </div>

      {/* Historical Insights Cards */}
      <div className="card-header" style={{ marginBottom: '-1rem', marginTop: '0.5rem' }}>
        <div>
          <h4 className="card-title"><History size={18} /> Incident Retrospective Insights</h4>
          <span className="card-subtitle">Static patterns compiled from git histories and post-mortem files</span>
        </div>
      </div>

      <div className="grid-cols-3">
        {/* Insight 1 */}
        <div className="glass-card" style={{ background: 'rgba(139, 92, 246, 0.02)' }}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <div style={{ background: 'rgba(139, 92, 246, 0.12)', color: 'hsl(var(--accent-purple))', padding: '0.4rem', borderRadius: '8px' }}>
              <Cpu size={18} />
            </div>
            <div>
              <h5 style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>Concurrency Outages</h5>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4, marginTop: '0.4rem' }}>
                Out of 28 incidents, 7 were linked to asynchronous loops lacking mutex locking mechanisms, primarily in transaction routers.
              </p>
              <div style={{ marginTop: '0.75rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)' }}>
                Correlation index: 0.88 (Strong)
              </div>
            </div>
          </div>
        </div>

        {/* Insight 2 */}
        <div className="glass-card" style={{ background: 'rgba(6, 182, 212, 0.02)' }}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <div style={{ background: 'rgba(6, 182, 212, 0.12)', color: 'hsl(var(--accent-cyan))', padding: '0.4rem', borderRadius: '8px' }}>
              <Users size={18} />
            </div>
            <div>
              <h5 style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>Developer Churn Correlation</h5>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4, marginTop: '0.4rem' }}>
                Files with edits from &gt;4 different developers in a single sprint had a **300% higher probability** of breaking within 7 days.
              </p>
              <div style={{ marginTop: '0.75rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)' }}>
                Target threshold: max 2 devs per file/sprint
              </div>
            </div>
          </div>
        </div>

        {/* Insight 3 */}
        <div className="glass-card" style={{ background: 'rgba(16, 185, 129, 0.02)' }}>
          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.12)', color: 'rgb(52, 211, 153)', padding: '0.4rem', borderRadius: '8px' }}>
              <Compass size={18} />
            </div>
            <div>
              <h5 style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>Static Rule Efficacy</h5>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.4, marginTop: '0.4rem' }}>
                Since deploying AI prediction alerts in pre-commit hooks, critical incident counts in authentication middleware fell by **40%**.
              </p>
              <div style={{ marginTop: '0.75rem', fontSize: '0.7rem', color: 'rgba(255,255,255,0.3)', fontFamily: 'var(--font-mono)' }}>
                Outages averted: 9 (Jira estimate)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
