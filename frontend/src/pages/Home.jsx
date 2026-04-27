import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Layout>
      {/* 🔥 HERO SECTION */}
      <section id="home" className="relative min-h-[90vh] flex items-center justify-center pt-20 mb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-green-500/5 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              Empowering Health Excellence
            </span>
            <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.05] mb-8">
              Pioneering the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-green-300 to-green-500">
                Future of Care
              </span>
            </h1>

            <p className="text-gray-400 text-lg mb-10 max-w-lg leading-relaxed font-medium">
              Offenso Hospital integrates precision medical technology with a patient-centric philosophy, delivering world-class healthcare for a better tomorrow.
            </p>

            <div className="flex flex-wrap gap-5">
              <Link to="/signup">
                <button className="bg-gradient-to-r from-green-400 to-green-600 text-[#0b1220] px-10 py-4 rounded-2xl font-black shadow-2xl shadow-green-500/20 hover:scale-105 transition-all duration-300">
                  Book Consultation
                </button>
              </Link>

              <Link to="/login">
                <button className="bg-[#1e293b] hover:bg-[#2d3a4f] text-white px-10 py-4 rounded-2xl font-black transition-all border border-gray-800">
                  Patient Portal
                </button>
              </Link>
            </div>
          </motion.div>

          {/* IMAGE COMPOSITION */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden border border-gray-800 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
                alt="hospital facility"
                className="w-full aspect-[4/5] object-cover hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-transparent to-transparent"></div>
            </div>
            
            {/* FLOATING STATS */}
            <div className="absolute -bottom-10 -left-10 bg-[#0f172a] p-8 rounded-[2.5rem] border border-gray-800 shadow-2xl z-20 hidden lg:block animate-bounce-slow">
               <p className="text-4xl font-black text-green-400 mb-1">99%</p>
               <p className="text-[10px] text-gray-500 font-black uppercase tracking-widest">Success Rate</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 📊 CORE METRICS */}
      <section className="max-w-7xl mx-auto px-6 mb-40">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { value: "150+", label: "Specialists", icon: "🩺" },
            { value: "25+", label: "Departments", icon: "🏥" },
            { value: "50k+", label: "Happy Patients", icon: "😊" },
            { value: "24/7", label: "Emergency", icon: "⚡" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#0f172a] p-10 rounded-[2.5rem] border border-gray-800 text-center hover:border-green-500/30 transition-all shadow-xl group"
            >
              <div className="text-3xl mb-4 group-hover:scale-125 transition-transform duration-500">{stat.icon}</div>
              <p className="text-3xl font-black text-white mb-2">{stat.value}</p>
              <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🩺 SPECIALTIES */}
      <section id="doctors" className="max-w-7xl mx-auto px-6 mb-40">
        <header className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Our Medical <span className="text-green-400">Pioneers</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium text-lg italic">"A legacy of excellence, driven by compassion and advanced medical intelligence."</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { name: "Dr. Ayesha Khan", dept: "Cardiologist", img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2" },
            { name: "Dr. Rahul Menon", dept: "Neurologist", img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7" },
            { name: "Dr. Anjali Nair", dept: "Orthopedic", img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e" },
          ].map((doc, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-[#0f172a] rounded-[3rem] p-4 border border-gray-800 shadow-2xl group transition-all hover:border-green-500/40"
            >
              <img
                src={doc.img}
                alt={doc.name}
                className="h-72 w-full object-cover rounded-[2.5rem] mb-6 grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="px-4 pb-6 text-center">
                <h3 className="text-2xl font-black text-white mb-1">{doc.name}</h3>
                <p className="text-green-400 text-[10px] font-black uppercase tracking-widest mb-6">{doc.dept}</p>
                <button className="w-full bg-[#1e293b] hover:bg-green-500 hover:text-[#0b1220] py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all">
                  Request Visit
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🧪 DIAGNOSTICS */}
      <section id="labs" className="max-w-7xl mx-auto px-6 mb-40">
        <div className="bg-[#0f172a] rounded-[4rem] border border-gray-800 p-12 md:p-24 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/5 blur-[100px] rounded-full"></div>
          
          <div className="grid md:grid-cols-2 gap-20 items-center relative z-10">
             <div>
                <h2 className="text-4xl md:text-5xl font-black text-white mb-8 leading-tight">Advanced <br/><span className="text-green-400">Diagnostic Centers</span></h2>
                <p className="text-gray-400 text-lg mb-10 leading-relaxed font-medium">
                   Our laboratories are equipped with high-precision robotic systems and advanced imaging technology to ensure the highest level of accuracy for every patient.
                </p>
                <div className="space-y-6">
                   {["High-Resolution Radiology", "Molecular Pathology", "Biochemical Analysis"].map((item, i) => (
                     <div key={i} className="flex items-center gap-4 group">
                        <div className="w-10 h-10 bg-green-500/10 rounded-xl flex items-center justify-center text-green-400 transition-all group-hover:bg-green-500 group-hover:text-black font-black">✓</div>
                        <span className="text-white font-bold tracking-tight">{item}</span>
                     </div>
                   ))}
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1581091012184-5caa7b66d2d1" className="rounded-3xl border border-gray-800 aspect-square object-cover" />
                <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" className="rounded-3xl border border-gray-800 aspect-square object-cover mt-8" />
             </div>
          </div>
        </div>
      </section>
      
      {/* 📞 CTA */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
         <div className="bg-gradient-to-r from-green-500 to-green-600 p-16 md:p-24 rounded-[4rem] text-center shadow-2xl shadow-green-500/20">
            <h2 className="text-4xl md:text-6xl font-black text-[#0b1220] mb-8">Ready to prioritize <br/>your health?</h2>
            <Link to="/signup">
              <button className="bg-[#0b1220] text-white px-12 py-5 rounded-[2rem] font-black text-lg hover:scale-105 transition-all shadow-2xl">
                Join Offenso Health Today
              </button>
            </Link>
         </div>
      </section>

    </Layout>
  );
}

export default Home;