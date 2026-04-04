import { useState } from 'react';

function Home() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedStat, setSelectedStat] = useState(null);
  const [showDoctorsList, setShowDoctorsList] = useState(false);
  const [showNursesList, setShowNursesList] = useState(false);
  const [showTechniciansList, setShowTechniciansList] = useState(false);

  const serviceArticles = {
    consultation: {
      title: "Physician Services",
      icon: "👨‍⚕️",
      summary: "Comprehensive Medical Consultation Management",
      content: `Physician services form the backbone of healthcare delivery. Our system manages doctor schedules, patient consultations, diagnoses, and treatment plans across all rural medcare centers.

      WHY IT'S IMPORTANT FOR HOSPITAL OPERATIONS:

      📋 Schedule Optimization: Effective physician scheduling ensures maximum coverage and minimizes patient wait times while preventing staff burnout.

      🎯 Consultation Tracking: Detailed records of every consultation help track treatment outcomes and provide continuity of care across centers.

      📊 Quality Metrics: Monitor diagnosis accuracy, treatment success rates, and patient recovery patterns to improve hospital performance.

      👨‍⚕️ Specialist Management: Coordinate specialists across multiple centers and manage referral patterns efficiently.

      💾 Medical Records: Maintain comprehensive digital medical records for better clinical decision-making and reduced medical errors.

      🏥 Capacity Planning: Data-driven insights help plan staffing needs, equipment requirements, and resource allocation.

      Efficient physician services management directly improves patient outcomes and hospital operational efficiency!`
    },
    emergency: {
      title: "Emergency Operations",
      icon: "🚑",
      summary: "24/7 Emergency Response Coordination",
      content: `Emergency operations are critical for saving lives. Our system coordinates ambulance dispatch, emergency response teams, trauma care, and emergency resource allocation across all centers.

      WHY IT'S IMPORTANT FOR HOSPITAL OPERATIONS:

      ⏰ Rapid Response: Coordinated dispatch ensures fastest possible response times with optimal resource allocation to emergency calls.

      🚑 Fleet Management: Track ambulance locations, availability, equipment status, and maintenance schedules to ensure 100% operational readiness.

      👨‍⚕️ Team Coordination: Manage emergency response teams, ensure adequate staffing, and track response performance metrics.

      🩹 Triage Management: Efficient triage systems ensure critical patients receive immediate care and proper resource allocation.

      📍 Location Optimization: Strategically positioned emergency centers minimize ETA and improve response coverage for rural areas.

      💪 Trauma Care: Equipped departments with trained trauma teams to handle severe injuries, heart attacks, and life-threatening conditions.

      24/7 emergency readiness is essential for rural healthcare accessibility and patient survival rates!`
    },
    pharmacy: {
      title: "Pharmacy Management",
      icon: "💊",
      summary: "Medicine Inventory & Distribution Control",
      content: `Pharmacy management ensures medicines are always available when needed. Our system manages medicine inventory, stock levels, pricing, supplier relationships, and pharmaceutical distribution.

      WHY IT'S IMPORTANT FOR HOSPITAL OPERATIONS:

      💰 Cost Control: Inventory management prevents overstocking and reduces medicine wastage, improving hospital profitability.

      🎯 Stock Availability: Real-time inventory tracking ensures critical medicines are always in stock to serve patients immediately.

      📦 Supply Chain: Optimize supplier relationships, negotiate better prices, and maintain reliable pharmaceutical supply chains.

      🔬 Inventory Accuracy: Reduce theft, damage, and expiration losses through systematic inventory management and audits.

      💊 Medicine Safety: Track medicine batch numbers, expiration dates, and recalls to ensure patient medication safety.

      🏥 Integration: Connect pharmacy data with patient records for accurate prescription verification and drug interaction checking.

      Efficient pharmacy operations reduce costs, prevent medicine shortages, and ensure patient medication safety!`
    },
    healthcheck: {
      title: "Health Analytics",
      icon: "📊",
      summary: "Disease Tracking & Population Health Monitoring",
      content: `Health analytics provides insights into disease patterns and population health. Our system tracks health metrics, disease statistics, prevention programs, and population health outcomes.

      WHY IT'S IMPORTANT FOR HOSPITAL OPERATIONS:

      🔍 Disease Surveillance: Monitor disease patterns across communities to identify outbreaks and implement preventive measures early.

      📊 Health Trends: Analyze health data to understand disease prevalence, seasonal variations, and emerging health threats.

      👥 Population Health: Track community health indicators to design targeted prevention and wellness programs.

      💪 Preventive Care: Use health data to identify at-risk populations and implement preventive interventions before diseases develop.

      📈 Performance Metrics: Monitor hospital performance through health outcome metrics, recovery rates, and patient satisfaction.

      🎯 Resource Planning: Use health analytics to plan hospital capacity, staffing, and equipment needs based on disease trends.

      ❤️ Community Health: Contribute to rural community health improvement through data-driven health initiatives and awareness programs.

      Health analytics enables proactive healthcare management and improves overall community health outcomes!`
    }
  };

  const locations = [
    {
      name: "Rural Town Center",
      address: "123 Healthcare Road, Rural Town, ST 12345",
      distance: "0.5 km away",
      eta: "5-7 minutes"
    },
    {
      name: "North Village Clinic",
      address: "456 Oak Avenue, North Village, ST 12346",
      distance: "2.3 km away",
      eta: "8-10 minutes"
    },
    {
      name: "East Farm Station",
      address: "789 Farm Road, East Farm, ST 12347",
      distance: "3.5 km away",
      eta: "12-15 minutes"
    },
    {
      name: "West County Hospital",
      address: "321 County Lane, West County, ST 12348",
      distance: "4.2 km away",
      eta: "15-18 minutes"
    }
  ];

  const doctors = [
    { name: "Dr. Rajesh Singh", specialization: "Cardiology" },
    { name: "Dr. Priya Patel", specialization: "General Surgery" },
    { name: "Dr. Amit Kumar", specialization: "Internal Medicine" },
    { name: "Dr. Neha Sharma", specialization: "Pediatrics" },
    { name: "Dr. Vikram Gupta", specialization: "Emergency Medicine" },
    { name: "Dr. Anita Verma", specialization: "Obstetrics & Gynecology" },
    { name: "Dr. Sanjay Desai", specialization: "Orthopedics" },
    { name: "Dr. Meera Iyer", specialization: "Neurology" }
  ];

  const nurses = [
    "Nurse Sarah Johnson",
    "Nurse Maria Garcia",
    "Nurse Jennifer Lee",
    "Nurse Patricia Brown",
    "Nurse Michelle Martinez",
    "Nurse Catherine Davis",
    "Nurse Lisa Anderson",
    "Nurse Emily Taylor"
  ];

  const technicians = [
    "Lab Tech: Rajesh Patel",
    "Rad Tech: Arjun Singh",
    "Lab Tech: Priya Sharma",
    "ECG Tech: Vikram Kumar",
    "Lab Tech: Neha Gupta",
    "Rad Tech: Sunita Das",
    "Lab Tech: Rohit Joshi",
    "ICU Tech: Anjali Nair"
  ];

  const handleEmergency = () => {
    setShowBookingModal(true);
    setSelectedLocation(null);
  };

  const handleSelectLocation = (location) => {
    setSelectedLocation(location);
  };

  const handleConfirmEmergency = () => {
    if (selectedLocation) {
      alert(`� EMERGENCY DISPATCH CONFIRMED!\n\nReceiving Center: ${selectedLocation.name}\nAddress: ${selectedLocation.address}\nExpected Response: ${selectedLocation.eta}\n\nDispatch Code: EMS-${Math.random().toString(36).substr(2, 9).toUpperCase()}\n\nEmergency response team dispatched. Patient transport in progress to receiving center.`);
      setShowBookingModal(false);
      setSelectedLocation(null);
    }
  };

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Hospital Management System</h1>
          <p style={styles.heroSubtitle}>Manage hospital operations, emergency response, and patient care efficiently across all rural medicare centers</p>
          <button 
            onClick={handleEmergency}
            style={styles.ctaButton}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            🚨 Emergency Response
          </button>
        </div>
        <div style={styles.heroImage}>
          <div style={styles.heroEmoji}>🏥</div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.statsSection}>
        <h2 style={styles.sectionTitle}>Hospital Network Overview</h2>
        <div style={styles.statsGrid}>
          <div 
            style={{...styles.statCard, ...(selectedStat === 'centers' ? styles.statCardActive : {})}}
            onClick={() => setSelectedStat(selectedStat === 'centers' ? null : 'centers')}
          >
            <h3 style={styles.statNumber}>4</h3>
            <p style={styles.statLabel}>Active Centers</p>
            {selectedStat === 'centers' && (
              <div style={styles.centersList}>
                {locations.map((location, idx) => (
                  <div key={idx} style={styles.centerItem}>
                    <span style={styles.centerDot}>●</span>
                    <span style={styles.centerName}>{location.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div 
            style={{...styles.statCard, ...(selectedStat === 'beds' ? styles.statCardActive : {})}}
            onClick={() => setSelectedStat(selectedStat === 'beds' ? null : 'beds')}
          >
            <h3 style={styles.statNumber}>150+</h3>
            <p style={styles.statLabel}>Hospital Beds</p>
            {selectedStat === 'beds' && (
              <div style={styles.bedsInfo}>
                <div style={styles.bedDetail}>General Ward: 45 beds</div>
                <div style={styles.bedDetail}>ICU: 20 beds</div>
                <div style={styles.bedDetail}>Emergency: 15 beds</div>
                <div style={styles.bedDetail}>Maternity: 30 beds</div>
                <div style={styles.bedDetail}>Surgery: 25 beds</div>
                <div style={styles.bedDetail}>Pediatrics: 15 beds</div>
              </div>
            )}
          </div>
          <div 
            style={{...styles.statCard, ...(selectedStat === 'staff' ? styles.statCardActive : {})}}
            onClick={() => setSelectedStat(selectedStat === 'staff' ? null : 'staff')}
          >
            <h3 style={styles.statNumber}>124</h3>
            <p style={styles.statLabel}>Medical Staff</p>
            {selectedStat === 'staff' && (
              <div style={styles.staffInfo}>
                <div 
                  style={{...styles.staffDetail, ...styles.staffClickable}}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDoctorsList(!showDoctorsList);
                  }}
                >
                  👨‍⚕️ Doctors: 28 {showDoctorsList ? '▼' : '▶'}
                </div>
                {showDoctorsList && (
                  <div style={styles.doctorsList}>
                    {doctors.map((doctor, idx) => (
                      <div key={idx} style={styles.doctorItem}>
                        <span style={styles.doctorName}>{doctor.name}</span>
                        <span style={styles.specialization}>{doctor.specialization}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div 
                  style={{...styles.staffDetail, ...styles.staffClickable}}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowNursesList(!showNursesList);
                  }}
                >
                  👩‍⚕️ Nurses: 52 {showNursesList ? '▼' : '▶'}
                </div>
                {showNursesList && (
                  <div style={styles.nursesList}>
                    {nurses.map((nurse, idx) => (
                      <div key={idx} style={styles.nurseItem}>
                        <span style={styles.nurseName}>{nurse}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div 
                  style={{...styles.staffDetail, ...styles.staffClickable}}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowTechniciansList(!showTechniciansList);
                  }}
                >
                  🔬 Technicians: 44 {showTechniciansList ? '▼' : '▶'}
                </div>
                {showTechniciansList && (
                  <div style={styles.techniciansList}>
                    {technicians.map((tech, idx) => (
                      <div key={idx} style={styles.technicianItem}>
                        <span style={styles.technicianName}>{tech}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
          <div 
            style={{...styles.statCard, ...(selectedStat === 'coverage' ? styles.statCardActive : {})}}
            onClick={() => setSelectedStat(selectedStat === 'coverage' ? null : 'coverage')}
          >
            <h3 style={styles.statNumber}>24/7</h3>
            <p style={styles.statLabel}>Emergency Coverage</p>
            {selectedStat === 'coverage' && (
              <div style={styles.coverageInfo}>
                <div style={styles.coverageDetail}>✅ Round-the-clock availability</div>
                <div style={styles.coverageDetail}>✅ All 4 centers operational</div>
                <div style={styles.coverageDetail}>✅ Emergency teams on standby</div>
                <div style={styles.coverageDetail}>✅ Response time: 5-18 mins</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section style={styles.servicesSection}>
        <h2 style={styles.sectionTitle}>Our Services</h2>
        
        <div style={styles.servicesGrid}>
          <div 
            style={styles.serviceCard}
            onClick={() => setSelectedService('consultation')}
          >
            <div style={styles.serviceIcon}>👨‍⚕️</div>
            <h3>Physician Services</h3>
            <p>Manage doctor schedules, consultations, and patient diagnoses across all centers</p>
            <button style={styles.readMoreBtn}>Read More →</button>
          </div>
          <div 
            style={styles.serviceCard}
            onClick={() => setSelectedService('emergency')}
          >
            <div style={styles.serviceIcon}>🚑</div>
            <h3>Emergency Operations</h3>
            <p>Coordinate ambulance dispatch, emergency response teams, and trauma care</p>
            <button style={styles.readMoreBtn}>Read More →</button>
          </div>
          <div 
            style={styles.serviceCard}
            onClick={() => setSelectedService('pharmacy')}
          >
            <div style={styles.serviceIcon}>💊</div>
            <h3>Pharmacy Management</h3>
            <p>Manage medicine inventory, stock levels, and pharmaceutical distribution</p>
            <button style={styles.readMoreBtn}>Read More →</button>
          </div>
          <div 
            style={styles.serviceCard}
            onClick={() => setSelectedService('healthcheck')}
          >
            <div style={styles.serviceIcon}>📊</div>
            <h3>Health Analytics</h3>
            <p>Track health metrics, disease statistics, and population health reports</p>
            <button style={styles.readMoreBtn}>Read More →</button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.featuresSection}>
        <h2 style={styles.sectionTitle}>Hospital Capabilities</h2>
        <div style={styles.featuresGrid}>
          <div style={styles.featureBox}>
            <span style={styles.featureIcon}>⚡</span>
            <h4>Fast Response</h4>
            <p>Emergency response coordination with 5-18 min ETA across all centers</p>
          </div>
          <div style={styles.featureBox}>
            <span style={styles.featureIcon}>👥</span>
            <h4>Expert Teams</h4>
            <p>120+ medical professionals including doctors, nurses, and specialists</p>
          </div>
          <div style={styles.featureBox}>
            <span style={styles.featureIcon}>🏥</span>
            <h4>Full Resources</h4>
            <p>150+ beds, surgical units, ICU, and advanced diagnostic equipment</p>
          </div>
          <div style={styles.featureBox}>
            <span style={styles.featureIcon}>📋</span>
            <h4>Data Management</h4>
            <p>Integrated health records, analytics, and performance tracking</p>
          </div>
          <div style={styles.featureBox}>
            <span style={styles.featureIcon}>🔒</span>
            <h4>Secure System</h4>
            <p>Safe patient data handling and HIPAA compliant medical records</p>
          </div>
          <div style={styles.featureBox}>
            <span style={styles.featureIcon}>🌍</span>
            <h4>Rural Coverage</h4>
            <p>Dedicated healthcare for rural communities across multiple locations</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section style={styles.contactSection}>
        <h2 style={styles.sectionTitle}>Contact Hospital Administration</h2>
        <div style={styles.contactGrid}>
          <div style={styles.contactBox}>
            <p style={styles.contactTitle}>📞 Main Line</p>
            <p style={styles.contactValue}>+1-800-MEDICARE</p>
          </div>
          <div style={styles.contactBox}>
            <p style={styles.contactTitle}>🚨 Emergency</p>
            <p style={styles.contactValue}>911 or Local Emergency</p>
          </div>
          <div style={styles.contactBox}>
            <p style={styles.contactTitle}>📧 Administration</p>
            <p style={styles.contactValue}>admin@ruralmedicare.org</p>
          </div>
          <div style={styles.contactBox}>
            <p style={styles.contactTitle}>🏥 Hospital Hours</p>
            <p style={styles.contactValue}>24/7 Operations</p>
          </div>
        </div>
      </section>

      {/* Emergency Modal */}
      {showBookingModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <div style={styles.modalHeader}>
              <h2>🚑 Emergency Response Dispatch</h2>
              <button
                style={styles.closeButton}
                onClick={() => {
                  setShowBookingModal(false);
                  setSelectedLocation(null);
                }}
              >
                ✕
              </button>
            </div>

            <div style={styles.modalBody}>
              <p><strong>Select receiving center for emergency dispatch:</strong></p>

              <div style={styles.locationsList}>
                {locations.map((location, idx) => (
                  <div
                    key={idx}
                    style={{
                      ...styles.locationCard,
                      ...(selectedLocation?.name === location.name ? styles.locationCardActive : {})
                    }}
                    onClick={() => handleSelectLocation(location)}
                  >
                    <div style={styles.locationHeader}>
                      <h3 style={styles.locationName}>
                        {selectedLocation?.name === location.name ? '✓ ' : ''}{location.name}
                      </h3>
                      <span style={styles.distanceBadge}>{location.distance}</span>
                    </div>
                    <p style={styles.locationAddress}>📍 {location.address}</p>
                    <p style={styles.etaText}>⏱️ ETA: {location.eta}</p>
                  </div>
                ))}
              </div>

              {selectedLocation && (
                <div style={styles.selectedInfo}>
                  <h3>Selected Location:</h3>
                  <p style={styles.selectedAddress}>{selectedLocation.name}</p>
                  <p style={styles.selectedAddress}>{selectedLocation.address}</p>
                </div>
              )}
            </div>

            <div style={styles.modalFooter}>
              <button
                style={styles.cancelButton}
                onClick={() => {
                  setShowBookingModal(false);
                  setSelectedLocation(null);
                }}
              >
                Cancel
              </button>
              <button
                style={{
                  ...styles.confirmButton,
                  opacity: selectedLocation ? 1 : 0.5,
                  cursor: selectedLocation ? 'pointer' : 'not-allowed'
                }}
                onClick={handleConfirmEmergency}
                disabled={!selectedLocation}
              >
                🚨 Request Emergency Service
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Service Article Modal */}
      {selectedService && (
        <div style={styles.modalOverlay}>
          <div style={styles.serviceModal}>
            <div style={styles.serviceModalHeader}>
              <div style={styles.serviceModalTitle}>
                <span style={styles.serviceModalIcon}>{serviceArticles[selectedService].icon}</span>
                <h2>{serviceArticles[selectedService].title}</h2>
              </div>
              <button
                style={styles.closeButton}
                onClick={() => setSelectedService(null)}
              >
                ✕
              </button>
            </div>

            <div style={styles.serviceModalBody}>
              <p style={styles.serviceSubtitle}>{serviceArticles[selectedService].summary}</p>
              <div style={styles.serviceContent}>
                {serviceArticles[selectedService].content.split('\n\n').map((paragraph, idx) => (
                  <p key={idx} style={styles.contentParagraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div style={styles.serviceModalFooter}>
              <button
                style={styles.closeServiceButton}
                onClick={() => setSelectedService(null)}
              >
                Close Article
              </button>
              <button
                style={styles.contactButton}
                onClick={() => {
                  setSelectedService(null);
                  setShowBookingModal(true);
                }}
              >
                Get Help Now 🚨
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    color: "#333"
  },
  hero: {
    display: "flex",
    alignItems: "center",
    gap: "40px",
    padding: "60px 50px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    borderRadius: "0 0 20px 20px"
  },
  heroContent: {
    flex: 1
  },
  heroTitle: {
    fontSize: "48px",
    fontWeight: "bold",
    marginBottom: "20px",
    lineHeight: "1.2"
  },
  heroSubtitle: {
    fontSize: "20px",
    marginBottom: "30px",
    opacity: "0.95"
  },
  ctaButton: {
    padding: "15px 40px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#667eea",
    background: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "transform 0.3s ease",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
  },
  heroImage: {
    flex: 1,
    textAlign: "center"
  },
  heroImg: {
    maxWidth: "100%",
    borderRadius: "15px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
  },
  statsSection: {
    padding: "60px 50px",
    background: "#f8f9fa"
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px"
  },
  statCard: {
    padding: "30px",
    textAlign: "center",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    transition: "all 0.3s ease",
    cursor: "pointer",
    minHeight: "150px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start"
  },
  statCardActive: {
    boxShadow: "0 8px 25px rgba(102, 126, 234, 0.2)",
    borderTop: "3px solid #667eea"
  },
  statNumber: {
    fontSize: "36px",
    fontWeight: "bold",
    color: "#667eea",
    margin: "0 0 10px 0"
  },
  statLabel: {
    fontSize: "16px",
    color: "#666",
    margin: 0
  },
  centersList: {
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "2px solid #e9ecef",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "flex-start"
  },
  centerItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "13px",
    width: "100%",
    textAlign: "left"
  },
  centerDot: {
    color: "#667eea",
    fontSize: "16px",
    fontWeight: "bold"
  },
  centerName: {
    color: "#333",
    fontWeight: "500"
  },
  bedsInfo: {
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "2px solid #e9ecef",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "flex-start"
  },
  bedDetail: {
    fontSize: "13px",
    color: "#333",
    fontWeight: "500",
    width: "100%",
    textAlign: "left"
  },
  staffInfo: {
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "2px solid #e9ecef",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "flex-start"
  },
  staffDetail: {
    fontSize: "13px",
    color: "#333",
    fontWeight: "500",
    width: "100%",
    textAlign: "left"
  },
  staffClickable: {
    cursor: "pointer",
    padding: "8px 10px",
    background: "#f0f4ff",
    borderRadius: "6px",
    transition: "background 0.2s ease"
  },
  doctorsList: {
    marginTop: "12px",
    padding: "12px",
    background: "#f8f9fa",
    borderRadius: "6px",
    borderLeft: "3px solid #667eea",
    width: "100%"
  },
  doctorItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingBottom: "10px",
    marginBottom: "10px",
    borderBottom: "1px solid #e9ecef",
    fontSize: "12px"
  },
  doctorName: {
    color: "#667eea",
    fontWeight: "600",
    flex: 1
  },
  specialization: {
    color: "#666",
    fontSize: "11px",
    background: "white",
    padding: "3px 8px",
    borderRadius: "12px",
    marginLeft: "8px",
    whiteSpace: "nowrap"
  },
  nursesList: {
    marginTop: "12px",
    padding: "12px",
    background: "#f8f9fa",
    borderRadius: "6px",
    borderLeft: "3px solid #10b981",
    width: "100%"
  },
  nurseItem: {
    display: "flex",
    paddingBottom: "10px",
    marginBottom: "10px",
    borderBottom: "1px solid #e9ecef",
    fontSize: "12px"
  },
  nurseName: {
    color: "#10b981",
    fontWeight: "600",
    flex: 1
  },
  techniciansList: {
    marginTop: "12px",
    padding: "12px",
    background: "#f8f9fa",
    borderRadius: "6px",
    borderLeft: "3px solid #f59e0b",
    width: "100%"
  },
  technicianItem: {
    display: "flex",
    paddingBottom: "10px",
    marginBottom: "10px",
    borderBottom: "1px solid #e9ecef",
    fontSize: "12px"
  },
  technicianName: {
    color: "#f59e0b",
    fontWeight: "600",
    flex: 1
  },
  coverageInfo: {
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "2px solid #e9ecef",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    alignItems: "flex-start"
  },
  coverageDetail: {
    fontSize: "13px",
    color: "#333",
    fontWeight: "500",
    width: "100%",
    textAlign: "left"
  },
  servicesSection: {
    padding: "60px 50px",
    background: "white"
  },
  sectionTitle: {
    fontSize: "40px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "50px",
    color: "#333"
  },
  servicesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px"
  },
  serviceCard: {
    padding: "30px",
    background: "#f8f9fa",
    borderRadius: "12px",
    textAlign: "center",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
    border: "2px solid transparent"
  },
  serviceIcon: {
    fontSize: "48px",
    marginBottom: "15px"
  },
  featuresSection: {
    padding: "60px 50px",
    background: "#f8f9fa"
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px"
  },
  featureBox: {
    padding: "30px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    textAlign: "center"
  },
  featureIcon: {
    display: "inline-block",
    width: "50px",
    height: "50px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    fontSize: "28px",
    borderRadius: "50%",
    lineHeight: "50px",
    marginBottom: "15px"
  },
  contactSection: {
    padding: "60px 50px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    textAlign: "center"
  },
  contactInfo: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "30px",
    marginTop: "30px"
  },
  contactItem: {
    padding: "20px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "10px",
    backdropFilter: "blur(10px)"
  },
  contactIcon: {
    fontSize: "28px",
    marginRight: "10px"
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: "rgba(0, 0, 0, 0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    backdropFilter: "blur(4px)"
  },
  modal: {
    background: "white",
    borderRadius: "15px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
    maxWidth: "600px",
    width: "90%",
    maxHeight: "90vh",
    overflow: "auto",
    display: "flex",
    flexDirection: "column"
  },
  modalHeader: {
    padding: "25px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottom: "3px solid #667eea"
  },
  closeButton: {
    background: "rgba(255,255,255,0.3)",
    border: "none",
    color: "white",
    fontSize: "28px",
    cursor: "pointer",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    transition: "all 0.3s ease"
  },
  modalBody: {
    padding: "25px",
    flex: 1,
    overflowY: "auto"
  },
  instructionText: {
    fontSize: "16px",
    color: "#333",
    marginBottom: "20px",
    fontWeight: "500"
  },
  locationsList: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    marginBottom: "20px"
  },
  locationCard: {
    padding: "18px",
    border: "2px solid #e9ecef",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    background: "#f8f9fa"
  },
  locationCardActive: {
    border: "2px solid #667eea",
    background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))",
    boxShadow: "0 4px 15px rgba(102, 126, 234, 0.2)"
  },
  locationHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px"
  },
  locationName: {
    fontSize: "16px",
    fontWeight: "600",
    margin: 0,
    color: "#333"
  },
  distanceBadge: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#667eea",
    background: "white",
    padding: "4px 10px",
    borderRadius: "15px"
  },
  locationAddress: {
    fontSize: "13px",
    color: "#666",
    margin: "5px 0"
  },
  etaText: {
    fontSize: "13px",
    color: "#10b981",
    fontWeight: "600",
    margin: "5px 0 0 0"
  },
  selectedInfo: {
    padding: "15px",
    background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))",
    borderRadius: "10px",
    border: "2px dashed #667eea",
    marginTop: "15px"
  },
  selectedAddress: {
    fontSize: "14px",
    color: "#333",
    margin: "5px 0",
    fontWeight: "500"
  },
  modalFooter: {
    padding: "20px",
    display: "flex",
    gap: "10px",
    borderTop: "1px solid #e9ecef",
    background: "#f8f9fa"
  },
  cancelButton: {
    flex: 1,
    padding: "12px",
    background: "#e9ecef",
    color: "#333",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease"
  },
  confirmButton: {
    flex: 1,
    padding: "12px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease"
  },
  readMoreBtn: {
    marginTop: "15px",
    padding: "10px 20px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    transition: "all 0.3s ease"
  },
  serviceModal: {
    background: "white",
    borderRadius: "15px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
    maxWidth: "700px",
    width: "90%",
    maxHeight: "85vh",
    overflow: "auto",
    display: "flex",
    flexDirection: "column"
  },
  serviceModalHeader: {
    padding: "25px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderBottom: "3px solid #667eea",
    position: "sticky",
    top: 0
  },
  serviceModalTitle: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    flex: 1
  },
  serviceModalIcon: {
    fontSize: "40px"
  },
  serviceModalBody: {
    padding: "30px",
    flex: 1,
    overflowY: "auto"
  },
  serviceSubtitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#667eea",
    marginBottom: "25px",
    paddingBottom: "15px",
    borderBottom: "2px solid #e9ecef"
  },
  serviceContent: {
    lineHeight: "1.8"
  },
  contentParagraph: {
    fontSize: "15px",
    color: "#333",
    marginBottom: "20px",
    lineHeight: "1.8"
  },
  serviceModalFooter: {
    padding: "20px",
    display: "flex",
    gap: "10px",
    borderTop: "1px solid #e9ecef",
    background: "#f8f9fa",
    position: "sticky",
    bottom: 0
  },
  closeServiceButton: {
    flex: 1,
    padding: "12px",
    background: "#e9ecef",
    color: "#333",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease"
  },
  contactButton: {
    flex: 1,
    padding: "12px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease"
  }
};

export default Home;