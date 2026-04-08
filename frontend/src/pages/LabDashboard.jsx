import { useState, useEffect } from "react";
import api from "../api/axios";

function LabDashboard() {
  const [tests, setTests] = useState([]);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const { data } = await api.get("/lab");
      setTests(data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/lab/${id}/status`, { status });
      fetchTests();
    } catch (err) {
      console.error(err);
    }
  };

  const uploadReport = async (id) => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";

    fileInput.onchange = async () => {
      const file = fileInput.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("report", file);

      try {
        await api.post(`/lab/${id}/report`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        // alert("Report uploaded ✅");
        fetchTests();
      } catch (err) {
        console.error(err);
        // alert("Upload failed");
      }
    };

    fileInput.click();
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-white p-6">
      <h1 className="text-2xl font-bold mb-6">
        Lab <span className="text-green-400">Dashboard</span>
      </h1>

      <div className="space-y-4">
        {tests.length === 0 ? (
          <p className="text-gray-400 text-center">No test requests</p>
        ) : (
          tests.map((t) => (
            <div
              key={t._id}
              className="bg-[#0f172a] p-5 rounded-xl border border-gray-700 flex justify-between items-center"
            >
              {/* LEFT */}
              <div>
                <p className="font-semibold text-lg">
                  {t.patient?.name || "Patient"}
                </p>

                <p className="text-gray-400 text-sm">
                  🧪 {t.tests?.join(", ") || "No tests specified"}
                </p>

                <p className="text-gray-400 text-sm">
                  📅 {new Date(t.date).toDateString()}
                </p>

                <p className="text-sm mt-1">
                  Status:{" "}
                  <span
                    className={`${
                      t.testStatus === "completed"
                        ? "text-green-400"
                        : t.testStatus === "in-progress"
                        ? "text-yellow-400"
                        : "text-gray-400"
                    }`}
                  >
                    {t.testStatus || "pending"}
                  </span>
                </p>
              </div>

              {/* RIGHT ACTIONS */}
              <div className="flex flex-col items-end gap-2">

                {/* 🟡 PENDING */}
                {(!t.testStatus || t.testStatus === "pending") && (
                  <button
                    onClick={() => updateStatus(t._id, "in-progress")}
                    className="bg-yellow-500 px-4 py-1 rounded-md text-black font-semibold"
                  >
                    Start
                  </button>
                )}

                {/* 🔵 IN PROGRESS */}
                {t.testStatus === "in-progress" && (
                  <button
                    onClick={() => uploadReport(t._id)}
                    className="bg-green-500 text-black px-4 py-1 rounded-md font-semibold"
                  >
                    Upload Report
                  </button>
                )}

                {/* ✅ COMPLETED */}
                {t.testStatus === "completed" && (
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-green-400 text-sm font-semibold">
                      ✔ Report Uploaded
                    </span>

                    {t.reportUrl && (
                      <a
                        href={`http://localhost:5000/${t.reportUrl}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-green-400 text-xs underline"
                      >
                        View Report
                      </a>
                    )}
                  </div>
                )}

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default LabDashboard;