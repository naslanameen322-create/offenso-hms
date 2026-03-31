import { useState, useEffect } from "react";
import api from "../api/axios";

function PharmacyDashboard() {
  const [prescriptions, setPrescriptions] = useState([]);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    try {
      const { data } = await api.get("/pharmacy");
      setPrescriptions(data);
    } catch (err) {
      console.error(err);
    }
  };

  const markDispensed = async (id) => {
    await api.put(`/pharmacy/${id}/dispense`);
    fetchPrescriptions();
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-white p-6">
      <h1 className="text-2xl font-bold mb-6">
        Pharmacy <span className="text-green-400">Dashboard</span>
      </h1>

      <div className="space-y-4">
        {prescriptions.length === 0 ? (
          <p className="text-gray-400 text-center">
            No prescriptions available
          </p>
        ) : (
          prescriptions.map((p) => (
            <div
              key={p._id}
              className="bg-[#0f172a] p-5 rounded-xl border border-gray-700 flex justify-between items-center"
            >
              {/* LEFT */}
              <div>
                <p className="font-semibold text-lg">
                  {p.patient?.name}
                </p>

                <p className="text-gray-400 text-sm">
                  💊 {p.medicines?.join(", ")}
                </p>

                <p className="text-gray-400 text-sm">
                  📅 {new Date(p.date).toDateString()}
                </p>

                <p className="text-sm mt-1">
                  Status:{" "}
                  <span
                    className={
                      p.medicineStatus === "dispensed"
                        ? "text-green-400"
                        : "text-yellow-400"
                    }
                  >
                    {p.medicineStatus || "pending"}
                  </span>
                </p>
              </div>

              {/* RIGHT */}
              <div>
                {p.medicineStatus === "dispensed" ? (
                  <span className="text-green-400 font-semibold">
                    ✔ Dispensed
                  </span>
                ) : (
                  <button
                    onClick={() => markDispensed(p._id)}
                    className="bg-green-500 text-black px-4 py-1 rounded-md font-semibold"
                  >
                    Dispense
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default PharmacyDashboard;