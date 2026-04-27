import { useState, useEffect } from "react";
import api from "../../api/axios";
import { Card, Badge } from "../../components/ui";

function AdminDoctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const { data } = await api.get("/admin/doctors");
      setDoctors(data);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <header>
        <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Medical Faculty</p>
        <h2 className="text-5xl font-black tracking-tight text-white">Practitioner <span className="text-green-400">Directory</span></h2>
        <p className="text-gray-500 font-medium mt-2">Verified medical professionals and clinical specialists.</p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {doctors.length === 0 ? (
          <div className="col-span-full py-24 text-center text-gray-500 font-medium italic">Synchronizing medical staff database...</div>
        ) : (
          doctors.map((d) => (
            <Card
              key={d._id}
              className="group hover:border-green-500/30 shadow-2xl transition-all relative overflow-hidden"
              noPadding
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-bl-full -mr-16 -mt-16 transition-all group-hover:bg-green-500/10"></div>
              
              <div className="p-8">
                <div className="flex items-center gap-5 mb-8">
                   <div className="w-16 h-16 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-400 text-3xl font-black shadow-inner transition-all group-hover:bg-green-500 group-hover:text-[#0b1220]">
                      {d.user?.name?.charAt(0) || d.name?.charAt(0)}
                   </div>
                   <div>
                      <p className="font-black text-2xl tracking-tight text-white group-hover:text-green-400 transition-colors">Dr. {d.user?.name || d.name}</p>
                      <Badge variant="success" className="mt-2 px-3 py-1 text-[9px]">{d.department}</Badge>
                   </div>
                </div>

                <div className="space-y-5 pt-6 border-t border-gray-800/50">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 font-black uppercase tracking-widest text-[9px]">Qualification</span>
                    <span className="text-gray-300 font-bold text-xs">{d.qualification || "General Physician"}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 font-black uppercase tracking-widest text-[9px]">Clinical Experience</span>
                    <Badge variant="neutral" className="font-black">{d.experience || 0} Years</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-500 font-black uppercase tracking-widest text-[9px]">License ID</span>
                    <span className="text-gray-400 font-mono text-[10px] uppercase">MD-{d._id.slice(-6)}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}



export default AdminDoctors;
