import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

function LabDashboard() {
  const navigate = useNavigate();

  const [records, setRecords] = useState([]);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [testIndex, setTestIndex] = useState(0);
  const [file, setFile] = useState(null);

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  // 📄 Fetch pending tests
  const fetchTests = async () => {
    try {
      const { data } = await api.get("/lab");
      setRecords(data);
    } catch (error) {
      console.error(error);
    }
  };

  // 📤 Upload report
  const handleUpload = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("recordId", selectedRecord._id);
      formData.append("testIndex", testIndex);

      await api.post("/lab/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Report uploaded");

      setFile(null);
      fetchTests();

    } catch (error) {
      console.error(error);
      alert("Upload failed");
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  return (
    <div className="min-h-screen bg-green-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-green-700">
          Lab Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* 🧪 Pending Tests */}
      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-4">Pending Tests</h2>

        {records.length === 0 ? (
          <p>No pending tests</p>
        ) : (
          <ul className="space-y-3">
            {records.map((rec) =>
              rec.tests.map((test, index) => (
                test.status === "pending" && (
                  <li
                    key={`${rec._id}-${index}`}
                    className="p-3 border rounded-lg flex justify-between items-center"
                  >
                    <span>
                      {rec.patient?.name} | {test.testType}
                    </span>

                    <button
                      onClick={() => {
                        setSelectedRecord(rec);
                        setTestIndex(index);
                      }}
                      className="bg-green-600 text-white px-3 py-1 rounded"
                    >
                      Upload
                    </button>
                  </li>
                )
              ))
            )}
          </ul>
        )}
      </div>

      {/* 📤 Upload Section */}
      {selectedRecord && (
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">
            Upload Report
          </h2>

          <form onSubmit={handleUpload} className="space-y-3">
            <input
              type="file"
              className="w-full"
              onChange={(e) => setFile(e.target.files[0])}
              required
            />

            <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
              Upload Report
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default LabDashboard;