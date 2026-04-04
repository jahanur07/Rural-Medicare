import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import HospitalDashboard from "./pages/HospitalDashboard";
import EmergencyDashboard from "./pages/EmergencyDashboard";
import HealthCheck from "./pages/HealthCheck";
import Pharmacy from "./pages/Pharmacy";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<HospitalDashboard />} />
        <Route path="/emergency" element={<EmergencyDashboard />} />
        <Route path="/health" element={<HealthCheck />} />
        <Route path="/pharmacy" element={<Pharmacy />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;