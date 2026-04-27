import { useState, useEffect } from "react";
import api from "../../api/axios";
import { Card, Badge } from "../../components/ui";

function AdminAnalytics() {
  const [trends, setTrends] = useState([]);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const { data } = await api.get("/admin/analytics");
      setTrends(data);
    } catch (err) { console.error(err); }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <header>
        <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.3em] mb-2 px-1">Clinical Intelligence</p>
        <h2 className="text-5xl font-black tracking-tight text-white">Medical <span className="text-green-400">Trends</span></h2>
        <p className="text-gray-500 font-medium mt-2">Aggregated diagnostics and illness prevalence analytics.</p>
      </header>

      <Card className="shadow-2xl border-green-500/10">
         <div className="flex items-center gap-3 mb-10">
            <div className="w-1.5 h-6 bg-green-500 rounded-full"></div>
            <h3 className="text-xl font-black text-white uppercase tracking-wider">Global Diagnostic Log</h3>
         </div>
         
         <div className="overflow-x-auto">
           <table className="w-full text-left">
              <thead className="border-b border-gray-800">
                <tr>
                  <th className="pb-6 text-gray-500 text-[10px] uppercase font-black tracking-widest px-4">Medical Code</th>
                  <th className="pb-6 text-gray-500 text-[10px] uppercase font-black tracking-widest">Diagnosis / Illness Name</th>
                  <th className="pb-6 text-gray-500 text-[10px] uppercase font-black tracking-widest text-right px-4">Incidence</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/50 text-white">
                {trends.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="py-20 text-center text-gray-500 italic font-medium">Scanning institutional datasets...</td>
                  </tr>
                ) : (
                  trends.map((t, idx) => (
                    <tr key={idx} className="hover:bg-gray-800/20 transition-colors group">
                      <td className="py-8 px-4 font-mono text-green-400 text-sm font-bold tracking-tighter">{t.code}</td>
                      <td className="py-8 font-black text-white text-2xl tracking-tight group-hover:translate-x-1 transition-transform">{t.diagnosis}</td>
                      <td className="py-8 px-4 text-right">
                         <Badge variant="success" className="px-6 py-2 text-xs">
                           {t.count} Cases
                         </Badge>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
           </table>
         </div>
      </Card>
    </div>
  );
}



export default AdminAnalytics;
