import { useState, useEffect } from "react";
import api from "../../api/axios";
import { Card, Button, Badge } from "../../components/ui";

function AdminPatients() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const { data } = await api.get("/admin/users");
      setUsers(data);
    } catch (err) { console.error(err); }
  };

  const updateRole = async (id, role) => {
    try {
      await api.put(`/admin/users/${id}/role`, { role });
      fetchUsers();
    } catch (err) { console.error(err); }
  };

  const deleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await api.delete(`/admin/users/${id}`);
        fetchUsers();
      } catch (err) { console.error(err); }
    }
  };

  const getRoleVariant = (role) => {
    switch (role) {
      case "admin": return "danger";
      case "doctor": return "info";
      case "patient": return "success";
      case "op": return "warning";
      default: return "neutral";
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <header>
        <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Access Control</p>
        <h2 className="text-5xl font-black tracking-tight text-white">Personnel <span className="text-green-400">Database</span></h2>
        <p className="text-gray-500 font-medium mt-2">Manage user credentials, authorization levels, and platform access.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {users.length === 0 ? (
          <div className="col-span-full py-24 text-center text-gray-500 font-medium italic">Synchronizing user authentication records...</div>
        ) : (
          users.map((u) => (
            <Card
              key={u._id}
              className="group hover:border-gray-700/50 shadow-2xl transition-all"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div className="flex items-center gap-4">
                   <div className="w-14 h-14 bg-gray-800/50 rounded-2xl flex items-center justify-center text-gray-400 font-black text-2xl group-hover:bg-green-500 group-hover:text-[#0b1220] transition-all">
                      {u.name?.charAt(0) || "U"}
                   </div>
                   <div>
                      <p className="font-black text-xl text-white group-hover:text-green-400 transition-colors">{u.name}</p>
                      <p className="text-xs text-gray-500 font-medium">{u.email}</p>
                      <Badge variant={getRoleVariant(u.role)} className="mt-3 inline-block">
                        {u.role}
                      </Badge>
                   </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <select
                    onChange={(e) => updateRole(u._id, e.target.value)}
                    className="flex-1 sm:flex-none bg-[#0b1220] text-[10px] uppercase font-black tracking-widest text-gray-300 border border-gray-800 px-4 py-3 rounded-xl outline-none focus:border-green-500 transition-all cursor-pointer"
                    value={u.role}
                  >
                    <option value="patient">Patient</option>
                    <option value="doctor">Doctor</option>
                    <option value="lab">Lab</option>
                    <option value="pharmacy">Pharmacy</option>
                    <option value="admin">Admin</option>
                    <option value="op">Receptionist (OP)</option>
                  </select>

                  <Button
                    variant="danger"
                    onClick={() => deleteUser(u._id)}
                    className="px-4 py-3 rounded-xl"
                    icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>}
                  />
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}



export default AdminPatients;
