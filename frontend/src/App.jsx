import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";

// Temporary placeholder pages
const Patient = () => <h1>Patient Dashboard</h1>;
const Doctor = () => <h1>Doctor Dashboard</h1>;
const Lab = () => <h1>Lab Dashboard</h1>;
const Pharmacy = () => <h1>Pharmacy Dashboard</h1>;
const OP = () => <h1>Receptionist Dashboard</h1>;
const Admin = () => <h1>Admin Dashboard</h1>;

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/patient" element={<Patient />} />
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/lab" element={<Lab />} />
        <Route path="/pharmacy" element={<Pharmacy />} />
        <Route path="/op" element={<OP />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;