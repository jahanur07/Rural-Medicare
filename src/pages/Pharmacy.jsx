import { useState } from 'react';

function Pharmacy() {
  const [expandedPharmacy, setExpandedPharmacy] = useState(null);
  const [searchMedicine, setSearchMedicine] = useState('');

  const pharmacies = [
    {
      id: 1,
      name: "HealthCare Plus Pharmacy",
      location: "123 Main Street, Rural Town, ST 12345",
      phone: "+1-800-123-4567",
      hours: "8:00 AM - 10:00 PM",
      distance: "0.5 km",
      medicines: [
        { name: "Paracetamol 500mg", stock: "In Stock", price: "$2.50", quantity: 245 },
        { name: "Aspirin 100mg", stock: "In Stock", price: "$1.80", quantity: 189 },
        { name: "Insulin Injection", stock: "Low Stock", price: "$45.00", quantity: 12 },
        { name: "Amoxicillin 250mg", stock: "In Stock", price: "$4.20", quantity: 156 },
        { name: "Vitamin C 500mg", stock: "In Stock", price: "$3.00", quantity: 234 },
        { name: "Lisinopril 5mg", stock: "In Stock", price: "$6.50", quantity: 98 },
        { name: "Metformin 500mg", stock: "In Stock", price: "$5.75", quantity: 167 },
        { name: "Cough Syrup", stock: "In Stock", price: "$3.99", quantity: 67 }
      ]
    },
    {
      id: 2,
      name: "MediCare Clinic Pharmacy",
      location: "456 Oak Avenue, Rural Town, ST 12345",
      phone: "+1-800-234-5678",
      hours: "7:00 AM - 9:00 PM",
      distance: "1.2 km",
      medicines: [
        { name: "Paracetamol 500mg", stock: "In Stock", price: "$2.40", quantity: 267 },
        { name: "Ibuprofen 400mg", stock: "In Stock", price: "$2.90", quantity: 145 },
        { name: "Omeprazole 20mg", stock: "In Stock", price: "$7.20", quantity: 89 },
        { name: "Atorvastatin 10mg", stock: "In Stock", price: "$8.50", quantity: 76 },
        { name: "Cetirizine 10mg", stock: "In Stock", price: "$3.50", quantity: 198 },
        { name: "Doxycycline 100mg", stock: "Low Stock", price: "$5.40", quantity: 28 },
        { name: "Antacid Tablets", stock: "In Stock", price: "$2.75", quantity: 210 },
        { name: "Multivitamin Capsule", stock: "In Stock", price: "$4.50", quantity: 134 }
      ]
    },
    {
      id: 3,
      name: "Wellness Medical Store",
      location: "789 Elm Street, Rural Town, ST 12345",
      phone: "+1-800-345-6789",
      hours: "8:30 AM - 8:30 PM",
      distance: "1.8 km",
      medicines: [
        { name: "Paracetamol 500mg", stock: "In Stock", price: "$2.35", quantity: 289 },
        { name: "Ciprofloxacin 500mg", stock: "In Stock", price: "$6.75", quantity: 64 },
        { name: "Ranitidine 150mg", stock: "In Stock", price: "$4.25", quantity: 112 },
        { name: "Diphenhydramine", stock: "In Stock", price: "$3.80", quantity: 145 },
        { name: "Loratadine 10mg", stock: "In Stock", price: "$3.25", quantity: 176 },
        { name: "Fluoxetine 20mg", stock: "Low Stock", price: "$12.00", quantity: 19 },
        { name: "Penicillin V", stock: "In Stock", price: "$4.90", quantity: 87 },
        { name: "Eye Drops", stock: "In Stock", price: "$2.50", quantity: 223 }
      ]
    },
    {
      id: 4,
      name: "Community Health Pharmacy",
      location: "321 Pine Road, Rural Town, ST 12345",
      phone: "+1-800-456-7890",
      hours: "9:00 AM - 7:00 PM",
      distance: "2.1 km",
      medicines: [
        { name: "Paracetamol 500mg", stock: "In Stock", price: "$2.55", quantity: 213 },
        { name: "Naproxen 500mg", stock: "In Stock", price: "$3.40", quantity: 134 },
        { name: "Amlodipine 5mg", stock: "In Stock", price: "$9.20", quantity: 52 },
        { name: "Simvastatin 20mg", stock: "In Stock", price: "$11.50", quantity: 61 },
        { name: "Salbutamol Inhaler", stock: "In Stock", price: "$8.75", quantity: 43 },
        { name: "Prednisolone 5mg", stock: "Low Stock", price: "$6.30", quantity: 17 },
        { name: "Cimetidine 400mg", stock: "In Stock", price: "$4.10", quantity: 124 },
        { name: "Folic Acid 5mg", stock: "In Stock", price: "$2.20", quantity: 298 }
      ]
    },
    {
      id: 5,
      name: "Rural Relief Pharmacy",
      location: "654 Cedar Lane, Rural Town, ST 12345",
      phone: "+1-800-567-8901",
      hours: "7:30 AM - 9:30 PM",
      distance: "2.5 km",
      medicines: [
        { name: "Paracetamol 500mg", stock: "In Stock", price: "$2.30", quantity: 334 },
        { name: "Tramadol 50mg", stock: "In Stock", price: "$8.40", quantity: 78 },
        { name: "Gabapentin 300mg", stock: "Low Stock", price: "$10.20", quantity: 25 },
        { name: "Albuterol Inhaler", stock: "In Stock", price: "$9.50", quantity: 71 },
        { name: "Hydrocortisone Cream", stock: "In Stock", price: "$5.65", quantity: 89 },
        { name: "Levothyroxine 50mcg", stock: "In Stock", price: "$7.80", quantity: 134 },
        { name: "Metoprolol 25mg", stock: "In Stock", price: "$6.40", quantity: 98 },
        { name: "Zinc Supplement", stock: "In Stock", price: "$3.15", quantity: 267 }
      ]
    }
  ];

  const allMedicines = [];
  pharmacies.forEach(pharmacy => {
    pharmacy.medicines.forEach(medicine => {
      if (!allMedicines.find(m => m.name === medicine.name)) {
        allMedicines.push(medicine.name);
      }
    });
  });

  const filteredPharmacies = searchMedicine
    ? pharmacies.map(pharmacy => ({
        ...pharmacy,
        medicines: pharmacy.medicines.filter(med =>
          med.name.toLowerCase().includes(searchMedicine.toLowerCase())
        )
      })).filter(pharmacy => pharmacy.medicines.length > 0)
    : pharmacies;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>💊 Pharmacy Network</h1>
        <p style={styles.subtitle}>Find Medicines & Nearby Pharmacies</p>
      </div>

      {/* Search Bar */}
      <div style={styles.searchSection}>
        <input
          type="text"
          placeholder="Search for medicines..."
          value={searchMedicine}
          onChange={(e) => setSearchMedicine(e.target.value)}
          style={styles.searchInput}
        />
        {searchMedicine && (
          <button
            onClick={() => setSearchMedicine('')}
            style={styles.clearButton}
          >
            Clear
          </button>
        )}
      </div>

      {/* Results Info */}
      <div style={styles.resultInfo}>
        <p>Found <strong>{filteredPharmacies.length}</strong> pharmacy(ies) {searchMedicine ? `with "${searchMedicine}"` : ''}</p>
      </div>

      {/* Pharmacies List */}
      <div style={styles.pharmaciesContainer}>
        {filteredPharmacies.map((pharmacy) => (
          <div key={pharmacy.id} style={styles.pharmacyCard}>
            {/* Pharmacy Header */}
            <div
              style={styles.pharmacyHeader}
              onClick={() => setExpandedPharmacy(expandedPharmacy === pharmacy.id ? null : pharmacy.id)}
            >
              <div style={styles.pharmacyTitleSection}>
                <h2 style={styles.pharmacyName}>{pharmacy.name}</h2>
                <div style={styles.pharmacyMeta}>
                  <span style={styles.metaItem}>📍 {pharmacy.location}</span>
                  <span style={styles.metaItem}>📞 {pharmacy.phone}</span>
                </div>
                <div style={styles.pharmacyMeta}>
                  <span style={styles.metaItem}>🕐 {pharmacy.hours}</span>
                  <span style={{...styles.metaItem, color: '#667eea', fontWeight: 'bold'}}>📏 {pharmacy.distance} away</span>
                </div>
              </div>
              <div style={styles.expandIcon}>
                {expandedPharmacy === pharmacy.id ? '▼' : '▶'}
              </div>
            </div>

            {/* Medicines List - Expandable */}
            {expandedPharmacy === pharmacy.id && (
              <div style={styles.medicinesSection}>
                <h3 style={styles.medicinesTitle}>Available Medicines ({pharmacy.medicines.length})</h3>
                <div style={styles.medicinesGrid}>
                  {pharmacy.medicines.map((medicine, idx) => (
                    <div key={idx} style={styles.medicineCard}>
                      <div style={styles.medicineHeader}>
                        <h4 style={styles.medicineName}>{medicine.name}</h4>
                        <span style={{
                          ...styles.stockBadge,
                          backgroundColor: medicine.stock === 'In Stock' ? '#10b981' : '#f97316'
                        }}>
                          {medicine.stock}
                        </span>
                      </div>
                      <div style={styles.medicineDetails}>
                        <p style={styles.medicineDetail}>
                          <span style={styles.label}>Price:</span> {medicine.price}
                        </p>
                        <p style={styles.medicineDetail}>
                          <span style={styles.label}>Quantity:</span> {medicine.quantity} units
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredPharmacies.length === 0 && (
        <div style={styles.emptyState}>
          <p style={styles.emptyText}>
            No pharmacies found with "{searchMedicine}"
          </p>
          <button
            onClick={() => setSearchMedicine('')}
            style={styles.resetButton}
          >
            View All Pharmacies
          </button>
        </div>
      )}

      {/* Medicine List */}
      {!searchMedicine && (
        <div style={styles.medicineListSection}>
          <h2 style={styles.sectionTitle}>All Available Medicines</h2>
          <div style={styles.medicineTagContainer}>
            {allMedicines.map((med, idx) => (
              <span key={idx} style={styles.medicineTag}>{med}</span>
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
  searchSection: {
    marginBottom: "30px",
    display: "flex",
    gap: "10px",
    alignItems: "center"
  },
  searchInput: {
    flex: 1,
    padding: "15px 20px",
    fontSize: "16px",
    border: "2px solid #667eea",
    borderRadius: "10px",
    outline: "none",
    transition: "all 0.3s ease"
  },
  clearButton: {
    padding: "12px 20px",
    background: "#ff6b6b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease"
  },
  resultInfo: {
    padding: "15px 20px",
    background: "white",
    borderRadius: "8px",
    marginBottom: "20px",
    borderLeft: "4px solid #667eea",
    fontWeight: "500"
  },
  pharmaciesContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    marginBottom: "40px"
  },
  pharmacyCard: {
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
    overflow: "hidden",
    transition: "all 0.3s ease"
  },
  pharmacyHeader: {
    padding: "25px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    cursor: "pointer",
    background: "linear-gradient(to right, #f8f9fa, white)",
    borderBottom: "2px solid #f0f0f0",
    transition: "all 0.3s ease"
  },
  pharmacyTitleSection: {
    flex: 1
  },
  pharmacyName: {
    fontSize: "22px",
    fontWeight: "bold",
    margin: "0 0 12px 0",
    color: "#333"
  },
  pharmacyMeta: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    marginBottom: "8px"
  },
  metaItem: {
    fontSize: "14px",
    color: "#666",
    display: "flex",
    alignItems: "center",
    gap: "5px"
  },
  expandIcon: {
    fontSize: "20px",
    color: "#667eea",
    fontWeight: "bold",
    marginLeft: "20px",
    transition: "all 0.3s ease"
  },
  medicinesSection: {
    padding: "25px",
    background: "#f8f9fa",
    borderTop: "1px solid #e9ecef"
  },
  medicinesTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "20px",
    color: "#333"
  },
  medicinesGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
    gap: "15px"
  },
  medicineCard: {
    background: "white",
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #e9ecef",
    transition: "all 0.3s ease"
  },
  medicineHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: "12px",
    gap: "10px"
  },
  medicineName: {
    fontSize: "15px",
    fontWeight: "600",
    margin: 0,
    color: "#333",
    flex: 1
  },
  stockBadge: {
    padding: "4px 10px",
    borderRadius: "4px",
    color: "white",
    fontSize: "12px",
    fontWeight: "600",
    whiteSpace: "nowrap"
  },
  medicineDetails: {
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },
  medicineDetail: {
    fontSize: "13px",
    margin: 0,
    color: "#666"
  },
  label: {
    fontWeight: "600",
    color: "#333"
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
  },
  emptyText: {
    fontSize: "18px",
    color: "#666",
    marginBottom: "20px"
  },
  resetButton: {
    padding: "12px 30px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "16px",
    transition: "all 0.3s ease"
  },
  medicineListSection: {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.08)"
  },
  sectionTitle: {
    fontSize: "28px",
    fontWeight: "bold",
    marginBottom: "25px",
    color: "#333"
  },
  medicineTagContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px"
  },
  medicineTag: {
    padding: "8px 16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    transition: "all 0.3s ease"
  }
};

export default Pharmacy;