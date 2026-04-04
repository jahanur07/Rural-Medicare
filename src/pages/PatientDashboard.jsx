function PatientDashboard() {
  const data = [
    { location: "Kolkata", disease: "Dengue", cases: 120 },
    { location: "Delhi", disease: "Flu", cases: 80 }
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Patient Dashboard</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Location</th>
            <th>Disease</th>
            <th>Cases</th>
          </tr>
        </thead>

        <tbody>
          {data.map((d, i) => (
            <tr key={i}>
              <td>{d.location}</td>
              <td>{d.disease}</td>
              <td>{d.cases}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PatientDashboard;