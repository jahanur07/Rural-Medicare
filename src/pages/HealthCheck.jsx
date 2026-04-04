import { useState } from 'react';

function HealthCheck() {
  const [selectedMonth, setSelectedMonth] = useState('December');

  // Monthly disease data with percentages
  const diseaseData = {
    January: [
      { name: 'Diabetes', percentage: 22, count: 156, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 18, count: 128, color: '#4ECDC4' },
      { name: 'Cold & Flu', percentage: 25, count: 178, color: '#95E1D3' },
      { name: 'Respiratory Issues', percentage: 15, count: 107, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 12, count: 85, color: '#A8D8EA' },
      { name: 'Others', percentage: 8, count: 57, color: '#C7CEEA' }
    ],
    February: [
      { name: 'Diabetes', percentage: 20, count: 145, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 19, count: 137, color: '#4ECDC4' },
      { name: 'Cold & Flu', percentage: 28, count: 203, color: '#95E1D3' },
      { name: 'Respiratory Issues', percentage: 16, count: 116, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 11, count: 80, color: '#A8D8EA' },
      { name: 'Others', percentage: 6, count: 43, color: '#C7CEEA' }
    ],
    March: [
      { name: 'Diabetes', percentage: 21, count: 168, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 17, count: 136, color: '#4ECDC4' },
      { name: 'Cold & Flu', percentage: 23, count: 184, color: '#95E1D3' },
      { name: 'Respiratory Issues', percentage: 18, count: 144, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 13, count: 104, color: '#A8D8EA' },
      { name: 'Others', percentage: 8, count: 64, color: '#C7CEEA' }
    ],
    April: [
      { name: 'Diabetes', percentage: 19, count: 152, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 20, count: 160, color: '#4ECDC4' },
      { name: 'Allergies', percentage: 24, count: 192, color: '#95E1D3' },
      { name: 'Respiratory Issues', percentage: 14, count: 112, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 12, count: 96, color: '#A8D8EA' },
      { name: 'Others', percentage: 11, count: 88, color: '#C7CEEA' }
    ],
    May: [
      { name: 'Diabetes', percentage: 22, count: 176, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 18, count: 144, color: '#4ECDC4' },
      { name: 'Heat-related Illness', percentage: 20, count: 160, color: '#95E1D3' },
      { name: 'Allergies', percentage: 19, count: 152, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 13, count: 104, color: '#A8D8EA' },
      { name: 'Others', percentage: 8, count: 64, color: '#C7CEEA' }
    ],
    June: [
      { name: 'Diabetes', percentage: 20, count: 165, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 19, count: 157, color: '#4ECDC4' },
      { name: 'Heat-related Illness', percentage: 22, count: 182, color: '#95E1D3' },
      { name: 'Allergies', percentage: 17, count: 140, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 14, count: 116, color: '#A8D8EA' },
      { name: 'Others', percentage: 8, count: 66, color: '#C7CEEA' }
    ],
    July: [
      { name: 'Diabetes', percentage: 21, count: 178, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 18, count: 152, color: '#4ECDC4' },
      { name: 'Heat-related Illness', percentage: 25, count: 212, color: '#95E1D3' },
      { name: 'Dehydration', percentage: 16, count: 135, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 12, count: 101, color: '#A8D8EA' },
      { name: 'Others', percentage: 8, count: 68, color: '#C7CEEA' }
    ],
    August: [
      { name: 'Diabetes', percentage: 22, count: 185, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 19, count: 160, color: '#4ECDC4' },
      { name: 'Heat-related Illness', percentage: 23, count: 194, color: '#95E1D3' },
      { name: 'Infections', percentage: 17, count: 143, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 11, count: 93, color: '#A8D8EA' },
      { name: 'Others', percentage: 8, count: 67, color: '#C7CEEA' }
    ],
    September: [
      { name: 'Diabetes', percentage: 20, count: 172, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 20, count: 172, color: '#4ECDC4' },
      { name: 'Cold & Flu', percentage: 21, count: 181, color: '#95E1D3' },
      { name: 'Respiratory Issues', percentage: 17, count: 146, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 13, count: 112, color: '#A8D8EA' },
      { name: 'Others', percentage: 9, count: 77, color: '#C7CEEA' }
    ],
    October: [
      { name: 'Diabetes', percentage: 21, count: 189, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 19, count: 171, color: '#4ECDC4' },
      { name: 'Cold & Flu', percentage: 24, count: 216, color: '#95E1D3' },
      { name: 'Respiratory Issues', percentage: 18, count: 162, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 12, count: 108, color: '#A8D8EA' },
      { name: 'Others', percentage: 6, count: 54, color: '#C7CEEA' }
    ],
    November: [
      { name: 'Diabetes', percentage: 22, count: 198, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 18, count: 162, color: '#4ECDC4' },
      { name: 'Cold & Flu', percentage: 27, count: 243, color: '#95E1D3' },
      { name: 'Respiratory Issues', percentage: 16, count: 144, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 11, count: 99, color: '#A8D8EA' },
      { name: 'Others', percentage: 6, count: 54, color: '#C7CEEA' }
    ],
    December: [
      { name: 'Diabetes', percentage: 20, count: 185, color: '#FF6B6B' },
      { name: 'Hypertension', percentage: 19, count: 176, color: '#4ECDC4' },
      { name: 'Cold & Flu', percentage: 28, count: 259, color: '#95E1D3' },
      { name: 'Respiratory Issues', percentage: 17, count: 157, color: '#FFE66D' },
      { name: 'Heart Disease', percentage: 10, count: 92, color: '#A8D8EA' },
      { name: 'Others', percentage: 6, count: 55, color: '#C7CEEA' }
    ]
  };

  const months = Object.keys(diseaseData);
  const currentData = diseaseData[selectedMonth];
  const totalCases = currentData.reduce((sum, disease) => sum + disease.count, 0);

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>📊 Monthly Disease & Health Analytics Report</h1>
        <p style={styles.subtitle}>Disease Records & Statistics</p>
      </div>

      {/* Month Selector */}
      <div style={styles.monthSelector}>
        <p style={styles.monthLabel}>Select Month:</p>
        <div style={styles.buttonContainer}>
          {months.map((month) => (
            <button
              key={month}
              onClick={() => setSelectedMonth(month)}
              style={{
                ...styles.monthButton,
                ...(selectedMonth === month ? styles.monthButtonActive : {})
              }}
            >
              {month}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Card */}
      <div style={styles.summaryCard}>
        <div style={styles.summaryItem}>
          <h3 style={styles.summaryLabel}>Total Cases</h3>
          <p style={styles.summaryValue}>{totalCases}</p>
        </div>
        <div style={styles.summaryItem}>
          <h3 style={styles.summaryLabel}>Diseases Tracked</h3>
          <p style={styles.summaryValue}>{currentData.length}</p>
        </div>
        <div style={styles.summaryItem}>
          <h3 style={styles.summaryLabel}>Top Disease</h3>
          <p style={styles.summaryValue}>{currentData[0].name}</p>
        </div>
      </div>

      {/* Disease Records */}
      <div style={styles.diseaseContainer}>
        <h2 style={styles.sectionTitle}>Disease Distribution - {selectedMonth}</h2>
        
        <div style={styles.diseaseList}>
          {currentData.map((disease, index) => (
            <div key={index} style={styles.diseaseItem}>
              <div style={styles.diseaseHeader}>
                <div style={styles.diseaseInfo}>
                  <h3 style={styles.diseaseName}>{disease.name}</h3>
                  <p style={styles.diseaseCount}>{disease.count} cases</p>
                </div>
                <div style={styles.diseasePercentageBox}>
                  <span style={styles.diseasePercentage}>{disease.percentage}%</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div style={styles.progressBarContainer}>
                <div
                  style={{
                    ...styles.progressBar,
                    width: `${disease.percentage}%`,
                    backgroundColor: disease.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics Grid */}
      <div style={styles.statsGrid}>
        <div style={styles.statBox}>
          <div style={styles.statIcon}>🔴</div>
          <h3>Most Common</h3>
          <p>{currentData[0].name}</p>
          <p style={styles.statValue}>{currentData[0].percentage}%</p>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statIcon}>📈</div>
          <h3>Second Most Common</h3>
          <p>{currentData[1].name}</p>
          <p style={styles.statValue}>{currentData[1].percentage}%</p>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statIcon}>📊</div>
          <h3>Third Most Common</h3>
          <p>{currentData[2].name}</p>
          <p style={styles.statValue}>{currentData[2].percentage}%</p>
        </div>
        <div style={styles.statBox}>
          <div style={styles.statIcon}>✅</div>
          <h3>Least Common</h3>
          <p>{currentData[currentData.length - 1].name}</p>
          <p style={styles.statValue}>{currentData[currentData.length - 1].percentage}%</p>
        </div>
      </div>

      {/* Legend */}
      <div style={styles.legend}>
        <h3>Color Legend:</h3>
        <div style={styles.legendItems}>
          {currentData.slice(0, 3).map((disease, index) => (
            <div key={index} style={styles.legendItem}>
              <div style={{...styles.legendColor, backgroundColor: disease.color}}></div>
              <span>{disease.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 20px",
    background: "#f8f9fa"
  },
  header: {
    textAlign: "center",
    marginBottom: "40px",
    padding: "30px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    borderRadius: "15px"
  },
  title: {
    fontSize: "42px",
    margin: "0 0 10px 0",
    fontWeight: "bold"
  },
  subtitle: {
    fontSize: "18px",
    margin: 0,
    opacity: "0.9"
  },
  monthSelector: {
    marginBottom: "40px",
    padding: "20px",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },
  monthLabel: {
    fontSize: "16px",
    fontWeight: "bold",
    marginBottom: "15px",
    color: "#333"
  },
  buttonContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px"
  },
  monthButton: {
    padding: "10px 20px",
    border: "2px solid #667eea",
    background: "white",
    color: "#667eea",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.3s ease"
  },
  monthButtonActive: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    borderColor: "#667eea"
  },
  summaryCard: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "40px"
  },
  summaryItem: {
    padding: "25px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    textAlign: "center",
    borderLeft: "4px solid #667eea"
  },
  summaryLabel: {
    fontSize: "14px",
    color: "#666",
    margin: "0 0 10px 0",
    fontWeight: "600"
  },
  summaryValue: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#667eea",
    margin: 0
  },
  diseaseContainer: {
    background: "white",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    marginBottom: "40px"
  },
  sectionTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "30px",
    color: "#333"
  },
  diseaseList: {
    display: "flex",
    flexDirection: "column",
    gap: "25px"
  },
  diseaseItem: {
    padding: "20px",
    background: "#f8f9fa",
    borderRadius: "10px",
    border: "1px solid #e9ecef"
  },
  diseaseHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px"
  },
  diseaseInfo: {
    flex: 1
  },
  diseaseName: {
    fontSize: "18px",
    fontWeight: "bold",
    margin: "0 0 5px 0",
    color: "#333"
  },
  diseaseCount: {
    fontSize: "14px",
    color: "#666",
    margin: 0
  },
  diseasePercentageBox: {
    minWidth: "70px",
    textAlign: "right"
  },
  diseasePercentage: {
    fontSize: "24px",
    fontWeight: "bold",
    color: "#667eea"
  },
  progressBarContainer: {
    width: "100%",
    height: "10px",
    background: "#e9ecef",
    borderRadius: "10px",
    overflow: "hidden"
  },
  progressBar: {
    height: "100%",
    transition: "width 0.4s ease",
    borderRadius: "10px"
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginBottom: "40px"
  },
  statBox: {
    padding: "25px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    textAlign: "center",
    border: "2px solid #f0f0f0"
  },
  statIcon: {
    fontSize: "40px",
    marginBottom: "10px"
  },
  statValue: {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#667eea",
    margin: "10px 0 0 0"
  },
  legend: {
    padding: "25px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)"
  },
  legendItems: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
    gap: "15px",
    marginTop: "15px"
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  legendColor: {
    width: "20px",
    height: "20px",
    borderRadius: "4px"
  }
};

export default HealthCheck;