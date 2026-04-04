import { useState } from 'react';

function EmergencyDashboard() {
  const [filter, setFilter] = useState('all');

  const activeCases = [
    {
      id: 'EMG001',
      time: '09:15 AM',
      type: 'Cardiac Arrest',
      patient: 'Age 65, Male',
      location: 'Rural Town Center',
      status: 'Critical',
      team: 'Dr. Singh + 3 Paramedics',
      vitals: 'BP: Low, HR: Irregular'
    },
    {
      id: 'EMG002',
      time: '09:45 AM',
      type: 'Severe Accident',
      patient: 'Age 32, Female',
      location: 'East Farm Station',
      status: 'Critical',
      team: 'Dr. Patel + 4 Paramedics',
      vitals: 'BP: Moderate, HR: 110'
    },
    {
      id: 'EMG003',
      time: '10:20 AM',
      type: 'Respiratory Distress',
      patient: 'Age 58, Male',
      location: 'North Village Clinic',
      status: 'Moderate',
      team: 'Nurse Sharma + 2 Paramedics',
      vitals: 'BP: Normal, SpO2: 85%'
    },
    {
      id: 'EMG004',
      time: '11:00 AM',
      type: 'Poisoning',
      patient: 'Age 25, Female',
      location: 'West County Hospital',
      status: 'Moderate',
      team: 'Dr. Kumar + 3 Paramedics',
      vitals: 'BP: Low, HR: 95'
    }
  ];

  const recentCompleted = [
    {
      id: 'EMG000',
      time: '08:30 AM',
      type: 'Heart Attack',
      patient: 'Age 72, Male',
      location: 'Rural Town Center',
      status: 'Discharged',
      outcome: 'Stable, admitted to ICU'
    },
    {
      id: 'EMG-1',
      time: '07:45 AM',
      type: 'Fracture/Trauma',
      patient: 'Age 40, Male',
      location: 'East Farm Station',
      status: 'Completed',
      outcome: 'Surgery scheduled'
    }
  ];

  const filteredCases = filter === 'active' ? activeCases : filter === 'completed' ? recentCompleted : [...activeCases, ...recentCompleted];

  return (
    <div style={styles.container}>
      <h1 style={styles.pageTitle}>🚑 Emergency Operations Center</h1>

      {/* Alert Banner */}
      <div style={styles.alertBanner}>
        <span style={styles.alertIcon}>⚠️</span>
        <div>
          <p style={styles.alertTitle}>Active Emergency Cases: {activeCases.length}</p>
          <p style={styles.alertSubtext}>Monitor all ongoing emergency responses across rural medicare centers</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={styles.filterContainer}>
        <button
          style={{...styles.filterBtn, ...(filter === 'all' ? styles.filterBtnActive : {})}}
          onClick={() => setFilter('all')}
        >
          All Cases ({filteredCases.length})
        </button>
        <button
          style={{...styles.filterBtn, ...(filter === 'active' ? styles.filterBtnActive : {})}}
          onClick={() => setFilter('active')}
        >
          Active ({activeCases.length})
        </button>
        <button
          style={{...styles.filterBtn, ...(filter === 'completed' ? styles.filterBtnActive : {})}}
          onClick={() => setFilter('completed')}
        >
          Completed ({recentCompleted.length})
        </button>
      </div>

      {/* Cases Grid */}
      <div style={styles.casesGrid}>
        {filteredCases.map((emergencyCase) => (
          <div key={emergencyCase.id} style={{...styles.caseCard, ...getCardStyle(emergencyCase.status)}}>
            <div style={styles.caseHeader}>
              <div>
                <h3 style={styles.caseId}>{emergencyCase.id}</h3>
                <p style={styles.caseType}>{emergencyCase.type}</p>
              </div>
              <span style={{...styles.statusBadge, ...getStatusStyle(emergencyCase.status)}}>
                {emergencyCase.status}
              </span>
            </div>

            <div style={styles.caseDetails}>
              <div style={styles.detailRow}>
                <span style={styles.label}>Time:</span>
                <span>{emergencyCase.time}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.label}>Patient:</span>
                <span>{emergencyCase.patient}</span>
              </div>
              <div style={styles.detailRow}>
                <span style={styles.label}>Location:</span>
                <span>{emergencyCase.location}</span>
              </div>

              {emergencyCase.team && (
                <div style={styles.detailRow}>
                  <span style={styles.label}>Team:</span>
                  <span>{emergencyCase.team}</span>
                </div>
              )}

              {emergencyCase.vitals && (
                <div style={styles.detailRow}>
                  <span style={styles.label}>Vitals:</span>
                  <span style={{color: '#dc2626'}}>{emergencyCase.vitals}</span>
                </div>
              )}

              {emergencyCase.outcome && (
                <div style={styles.detailRow}>
                  <span style={styles.label}>Outcome:</span>
                  <span style={{color: '#059669'}}>{emergencyCase.outcome}</span>
                </div>
              )}
            </div>

            <div style={styles.caseFooter}>
              {emergencyCase.status === 'Critical' && (
                <button style={styles.priorityBtn}>
                  🆘 Priority Alert
                </button>
              )}
              {emergencyCase.status === 'Active' && (
                <button style={styles.updateBtn}>
                  📡 Request Update
                </button>
              )}
              {emergencyCase.status === 'Completed' && (
                <button style={styles.reviewBtn}>
                  📋 View Report
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div style={styles.legend}>
        <h3 style={styles.legendTitle}>Status Indicators</h3>
        <div style={styles.legendItems}>
          <div style={styles.legendItem}>
            <span style={{...styles.legendDot, background: '#dc2626'}}></span>
            <span>Critical - Immediate intervention required</span>
          </div>
          <div style={styles.legendItem}>
            <span style={{...styles.legendDot, background: '#f59e0b'}}></span>
            <span>Moderate - Under active treatment</span>
          </div>
          <div style={styles.legendItem}>
            <span style={{...styles.legendDot, background: '#10b981'}}></span>
            <span>Discharged/Completed - Resolved</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const getCardStyle = (status) => {
  if (status === 'Critical') {
    return { borderLeft: '5px solid #dc2626', background: '#fef2f2' };
  } else if (status === 'Moderate') {
    return { borderLeft: '5px solid #f59e0b', background: '#fffbf0' };
  } else {
    return { borderLeft: '5px solid #10b981', background: '#f0fdf4' };
  }
};

const getStatusStyle = (status) => {
  if (status === 'Critical') {
    return { background: '#dc2626', color: 'white' };
  } else if (status === 'Moderate') {
    return { background: '#f59e0b', color: 'white' };
  } else {
    return { background: '#10b981', color: 'white' };
  }
};

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '40px',
    background: '#f8f9fa',
    minHeight: '100vh'
  },
  pageTitle: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '20px',
    textAlign: 'center'
  },
  alertBanner: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '20px',
    background: '#fef2f2',
    border: '2px solid #dc2626',
    borderRadius: '10px',
    padding: '20px',
    marginBottom: '30px'
  },
  alertIcon: {
    fontSize: '32px',
    lineHeight: '1'
  },
  alertTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#dc2626',
    margin: '0'
  },
  alertSubtext: {
    fontSize: '13px',
    color: '#666',
    margin: '5px 0 0 0'
  },
  filterContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    borderBottom: '2px solid #e9ecef',
    paddingBottom: '0'
  },
  filterBtn: {
    padding: '12px 20px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontWeight: '600',
    color: '#999',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    borderBottom: '3px solid transparent',
    marginBottom: '-2px'
  },
  filterBtnActive: {
    color: '#667eea',
    borderBottomColor: '#667eea',
    background: '#f8f9fa'
  },
  casesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '20px',
    marginBottom: '30px'
  },
  caseCard: {
    background: 'white',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  caseHeader: {
    padding: '15px',
    background: '#f8f9fa',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    borderBottom: '1px solid #e9ecef'
  },
  caseId: {
    fontSize: '14px',
    fontWeight: '700',
    color: '#667eea',
    margin: '0'
  },
  caseType: {
    fontSize: '13px',
    color: '#333',
    fontWeight: '600',
    margin: '5px 0 0 0'
  },
  statusBadge: {
    padding: '6px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
    whiteSpace: 'nowrap'
  },
  caseDetails: {
    padding: '15px'
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    marginBottom: '10px',
    paddingBottom: '10px',
    borderBottom: '1px solid #e9ecef'
  },
  label: {
    fontWeight: '600',
    color: '#666',
    minWidth: '70px'
  },
  caseFooter: {
    padding: '12px 15px',
    background: '#f8f9fa',
    borderTop: '1px solid #e9ecef'
  },
  priorityBtn: {
    width: '100%',
    padding: '10px',
    background: '#dc2626',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '12px'
  },
  updateBtn: {
    width: '100%',
    padding: '10px',
    background: '#f59e0b',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '12px'
  },
  reviewBtn: {
    width: '100%',
    padding: '10px',
    background: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '12px'
  },
  legend: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  legendTitle: {
    fontSize: '16px',
    fontWeight: 'bold',
    color: '#333',
    margin: '0 0 15px 0'
  },
  legendItems: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '15px'
  },
  legendItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    fontSize: '13px',
    color: '#666'
  },
  legendDot: {
    width: '12px',
    height: '12px',
    borderRadius: '2px',
    flexShrink: 0
  }
};

export default EmergencyDashboard;