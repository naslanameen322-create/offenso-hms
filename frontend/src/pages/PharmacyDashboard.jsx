import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function PharmacyDashboard() {
  const navigate = useNavigate();

  const [records, setRecords] = useState([]);

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  // 📄 Fetch prescriptions
  const fetchPrescriptions = async () => {
    try {
      const { data } = await api.get("/pharmacy");
      setRecords(data);
    } catch (error) {
      console.error(error);
    }
  };

  // 💊 Mark as dispensed
  const handleDispense = async (recordId, index) => {
    try {
      await api.post("/pharmacy/dispense", {
        recordId,
        medicineIndex: index,
      });

      alert("Medicine dispensed");
      fetchPrescriptions();
    } catch (error) {
      console.error(error);
      alert("Error dispensing medicine");
    }
  };

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  return (
    <div className="min-h-screen bg-green-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-700">
          Pharmacy Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* 💊 Prescriptions */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Prescriptions
        </h2>

        {records.length === 0 ? (
          <p>No prescriptions</p>
        ) : (
          <ul className="space-y-3">
            {records.map((rec) =>
              rec.prescription.map((med, index) => (
                <li
                  key={`${rec._id}-${index}`}
                  className="p-3 border rounded-lg flex justify-between items-center"
                >
                  <span>
                    {rec.patient?.name} | {med.medicine} (
                    {med.dosage})
                  </span>

                  {med.status === "pending" ? (
                    <button
                      onClick={() =>
                        handleDispense(rec._id, index)
                      }
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Dispense
                    </button>
                  ) : (
                    <span className="text-green-600">
                      Dispensed
                    </span>
                  )}
                </li>
              ))
            )}
          </ul>
        )}
      </div>
    </div>
  );
}

export default PharmacyDashboard;