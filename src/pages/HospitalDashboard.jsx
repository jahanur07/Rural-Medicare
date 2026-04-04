import { useState } from 'react';

function HospitalDashboard() {
  const [selectedMetric, setSelectedMetric] = useState('overview');

  const hospitalStats = {
    totalBeds: 150,
    occupiedBeds: 87,
    availableBeds: 63,
    totalStaff: 124,
    doctors: 28,
    nurses: 52,
    technicians: 44
  };

  const departmentData = [
    { name: 'General Ward', beds: 45, occupied: 38, doctors: 6 },
    { name: 'ICU', beds: 20, occupied: 18, doctors: 5 },
    { name: 'Emergency', beds: 15, occupied: 12, doctors: 4 },
    { name: 'Maternity', beds: 30, occupied: 22, doctors: 6 },
    { name: 'Surgery', beds: 25, occupied: 14, doctors: 7 },
    { name: 'Pediatrics', beds: 15, occupied: 3, doctors: 4 }
  ];

  const emergencyLog = [
    { time: '09:30 AM', type: 'Trauma', location: 'Rural Town Center', status: '✅ Discharged' },
    { time: '10:15 AM', type: 'Cardiac', location: 'West County Hospital', status: '🏥 Admitted' },
    { time: '11:45 AM', type: 'Respiratory', location: 'East Farm Station', status: '🏥 Admitted' },
    { time: '01:20 PM', type: 'Accident', location: 'North Village Clinic', status: '⚕️ Treatment' }
  ];

  const occupancyRate = Math.round((hospitalStats.occupiedBeds / hospitalStats.totalBeds) * 100);
  const staffUtilization = Math.round(((hospitalStats.doctors + hospitalStats.nurses) / hospitalStats.totalStaff) * 100);

  return (
    <div style={styles.container}>
      <h1 style={styles.pageTitle}>Hospital Operations Dashboard</h1>
      
      {/* Key Metrics Cards */}
      <div style={styles.metricsGrid}>
        <div style={styles.metricCard}>
          <h3 style={styles.metricLabel}>Total Beds</h3>
          <p style={styles.metricValue}>{hospitalStats.totalBeds}</p>
          <div style={styles.metricSubtext}>Hospital Capacity</div>
        </div>

        <div style={styles.metricCard}>
          <h3 style={styles.metricLabel}>Bed Occupancy</h3>
          <p style={styles.metricValue}>{occupancyRate}%</p>
          <div style={styles.occupancyBar}>
            <div style={{...styles.occupancyFill, width: `${occupancyRate}%`}}></div>
          </div>
          <div style={styles.metricSubtext}>{hospitalStats.occupiedBeds} of {hospitalStats.totalBeds} beds occupied</div>
        </div>

        <div style={styles.metricCard}>
          <h3 style={styles.metricLabel}>Medical Staff</h3>
          <p style={styles.metricValue}>{hospitalStats.totalStaff}</p>
          <div style={styles.metricSubtext}>
            👨‍⚕️ {hospitalStats.doctors} Doctors | 👩‍⚕️ {hospitalStats.nurses} Nurses | 🔬 {hospitalStats.technicians} Technicians
          </div>
        </div>

        <div style={styles.metricCard}>
          <h3 style={styles.metricLabel}>Staff Efficiency</h3>
          <p style={styles.metricValue}>{staffUtilization}%</p>
          <div style={styles.occupancyBar}>
            <div style={{...styles.occupancyFill, width: `${staffUtilization}%`, background: 'linear-gradient(90deg, #10b981 0%, #059669 100%)'}}></div>
          </div>
          <div style={styles.metricSubtext}>Clinical staff allocation</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div style={styles.tabContainer}>
        <button 
          style={{...styles.tab, ...(selectedMetric === 'overview' ? styles.tabActive : {})}}
          onClick={() => setSelectedMetric('overview')}
        >
          Department Overview
        </button>
        <button 
          style={{...styles.tab, ...(selectedMetric === 'emergency' ? styles.tabActive : {})}}
          onClick={() => setSelectedMetric('emergency')}
        >
          Emergency Log
        </button>
      </div>

      {/* Department Overview */}
      {selectedMetric === 'overview' && (
        <div style={styles.contentSection}>
          <h2 style={styles.sectionTitle}>Department Status</h2>
          <div style={styles.departmentGrid}>
            {departmentData.map((dept, idx) => {
              const occupancy = Math.round((dept.occupied / dept.beds) * 100);
              return (
                <div key={idx} style={styles.departmentCard}>
                  <div style={styles.deptHeader}>
                    <h3 style={styles.deptName}>{dept.name}</h3>
                    <span style={{
                      ...styles.occupancyBadge,
                      background: occupancy > 80 ? '#ef4444' : occupancy > 60 ? '#f59e0b' : '#10b981'
                    }}>
                      {occupancy}%
                    </span>
                  </div>
                  
                  <div style={styles.deptMetric}>
                    <span>🛏️ Beds:</span>
                    <span>{dept.occupied}/{dept.beds}</span>
                  </div>

                  <div style={styles.bedBar}>
                    <div style={{
                      width: `${occupancy}%`,
                      height: '100%',
                      background: occupancy > 80 ? '#ef4444' : occupancy > 60 ? '#f59e0b' : '#10b981',
                      borderRadius: '4px',
                      transition: 'width 0.3s ease'
                    }}></div>
                  </div>

                  <div style={styles.deptMetric}>
                    <span>👨‍⚕️ Doctors:</span>
                    <span>{dept.doctors}</span>
                  </div>

                  <div style={styles.deptStatus}>
                    <span style={{
                      color: occupancy > 80 ? '#dc2626' : occupancy > 60 ? '#d97706' : '#059669',
                      fontWeight: '600'
                    }}>
                      {occupancy > 80 ? '⚠️ HIGH' : occupancy > 60 ? '⚡ MODERATE' : '✅ LOW'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Emergency Log */}
      {selectedMetric === 'emergency' && (
        <div style={styles.contentSection}>
          <h2 style={styles.sectionTitle}>Today's Emergency Cases</h2>
          <div style={styles.emergencyTable}>
            <div style={styles.tableHeader}>
              <div style={{flex: 1}}>Time</div>
              <div style={{flex: 1.5}}>Emergency Type</div>
              <div style={{flex: 2}}>Receiving Location</div>
              <div style={{flex: 1}}>Status</div>
            </div>

            {emergencyLog.map((log, idx) => (
              <div key={idx} style={styles.tableRow}>
                <div style={{flex: 1, fontWeight: '500'}}>{log.time}</div>
                <div style={{flex: 1.5, fontWeight: '500'}}>{log.type}</div>
                <div style={{flex: 2, color: '#666'}}>{log.location}</div>
                <div style={{flex: 1, fontWeight: '600'}}>{log.status}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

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
    marginBottom: '30px',
    textAlign: 'center'
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '40px'
  },
  metricCard: {
    background: 'white',
    padding: '25px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    border: '2px solid #e9ecef'
  },
  metricLabel: {
    fontSize: '13px',
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
    margin: '0 0 10px 0',
    letterSpacing: '0.5px'
  },
  metricValue: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#667eea',
    margin: '10px 0'
  },
  metricSubtext: {
    fontSize: '12px',
    color: '#999',
    marginTop: '10px'
  },
  occupancyBar: {
    height: '8px',
    background: '#e9ecef',
    borderRadius: '4px',
    overflow: 'hidden',
    marginTop: '10px'
  },
  occupancyFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)',
    transition: 'width 0.3s ease'
  },
  tabContainer: {
    display: 'flex',
    gap: '10px',
    marginBottom: '30px',
    borderBottom: '2px solid #e9ecef',
    paddingBottom: '0'
  },
  tab: {
    padding: '15px 25px',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
    fontWeight: '600',
    color: '#999',
    fontSize: '15px',
    borderBottom: '3px solid transparent',
    transition: 'all 0.3s ease',
    marginBottom: '-2px'
  },
  tabActive: {
    color: '#667eea',
    borderBottomColor: '#667eea',
    background: '#f8f9fa'
  },
  contentSection: {
    background: 'white',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  sectionTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '25px'
  },
  departmentGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px'
  },
  departmentCard: {
    background: '#f8f9fa',
    padding: '20px',
    borderRadius: '10px',
    border: '1px solid #e9ecef'
  },
  deptHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px'
  },
  deptName: {
    fontSize: '16px',
    fontWeight: '600',
    margin: 0,
    color: '#333'
  },
  occupancyBadge: {
    padding: '5px 12px',
    borderRadius: '20px',
    color: 'white',
    fontSize: '12px',
    fontWeight: '600'
  },
  deptMetric: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    margin: '10px 0',
    color: '#555'
  },
  bedBar: {
    height: '6px',
    background: '#e9ecef',
    borderRadius: '3px',
    overflow: 'hidden',
    margin: '10px 0'
  },
  deptStatus: {
    marginTop: '12px',
    paddingTop: '12px',
    borderTop: '1px solid #ddd',
    textAlign: 'center'
  },
  emergencyTable: {
    background: 'white'
  },
  tableHeader: {
    display: 'flex',
    padding: '15px 20px',
    background: '#f8f9fa',
    fontWeight: '600',
    color: '#333',
    borderBottom: '2px solid #e9ecef',
    gap: '15px'
  },
  tableRow: {
    display: 'flex',
    padding: '15px 20px',
    borderBottom: '1px solid #e9ecef',
    alignItems: 'center',
    gap: '15px',
    transition: 'background 0.2s ease',
    '&:hover': {
      background: '#f8f9fa'
    }
  }
};

export default HospitalDashboard;
