import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Home() {
  return (
    <Layout>
      {/* 🔥 HERO + ABOUT */}
      <section id="home" className="relative mb-32">
        {/* HERO */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
              Better Care for <br />
              <span className="bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
                A Better Tomorrow
              </span>
            </h1>

            <p className="text-gray-400 mb-6 max-w-lg">
              Offenso Hospital blends advanced technology with compassionate
              care, delivering world-class healthcare solutions tailored to
              every patient.
            </p>

            {/* 🔥 BUTTONS UPDATED */}
            <div className="flex gap-4">
              <Link to="/appointment">
                <button className="bg-gradient-to-r from-green-400 to-green-600 text-black px-6 py-3 rounded-lg font-semibold shadow-lg hover:scale-105 transition">
                  Book Appointment
                </button>
              </Link>

              <Link to="/login">
                <button className="border border-green-400 text-green-400 px-6 py-3 rounded-lg font-semibold hover:bg-green-400 hover:text-black transition">
                  Login
                </button>
              </Link>
            </div>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1586773860418-d37222d8fce3"
              alt="hospital"
              className="rounded-xl border border-gray-800 object-cover"
            />
            <div className="absolute inset-0 bg-black/40 rounded-xl"></div>
            <div className="absolute inset-0 bg-green-500/10 blur-2xl rounded-xl"></div>
          </motion.div>
        </div>

        {/* 🧠 ABOUT */}
        <div className="bg-[#0b1220]/80 backdrop-blur-xl border border-green-500/10 p-8 rounded-xl mb-20">
          <h2 className="text-2xl font-bold text-white mb-4">
            Welcome to <span className="text-green-400">Offenso Hospital</span>
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Offenso Hospital stands at the forefront of modern healthcare,
            combining cutting-edge diagnostics, expert medical professionals,
            and patient-first care. With decades of excellence, we provide
            advanced treatments across multiple specialties, ensuring precision,
            reliability, and compassion in every step of your journey.
          </p>
        </div>

        {/* 📊 STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { number: "120+", label: "Doctors" },
            { number: "20+", label: "Departments" },
            { number: "30+", label: "Years of Excellence" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-[#0b1220]/80 backdrop-blur-xl border border-green-500/10 p-6 rounded-xl text-center"
            >
              <h2 className="text-3xl text-green-400 font-bold">
                {item.number}
              </h2>
              <p className="text-gray-400">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 👨‍⚕️ DOCTORS */}
      <section id="doctors" className="relative mb-32 text-center">
        <div className="absolute inset-0 bg-green-500/5 blur-3xl"></div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 relative z-10">
          Meet Our <span className="text-green-400">Expert Doctors</span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-12 relative z-10">
          Our highly qualified specialists provide world-class medical care with
          precision, experience, and compassion for every patient.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          {[
            {
              name: "Dr. Ayesha Khan",
              dept: "Cardiologist",
              img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2",
            },
            {
              name: "Dr. Rahul Menon",
              dept: "Neurologist",
              img: "https://images.unsplash.com/photo-1537368910025-700350fe46c7",
            },
            {
              name: "Dr. Anjali Nair",
              dept: "Orthopedic",
              img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
            },
            {
              name: "Dr. Meera Iyer",
              dept: "Pediatrician",
              img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f",
            },
            {
              name: "Dr. Vivek Sharma",
              dept: "Dermatologist",
              img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d",
            },
            {
              name: "Dr. Arjun Pillai",
              dept: "General Medicine",
              img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
            },
          ].map((doc, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-[#0b1220]/80 backdrop-blur-xl border border-green-500/10 rounded-xl p-4 shadow-lg hover:shadow-green-500/20 transition"
            >
              <img
                src={doc.img}
                alt="doctor"
                className="h-56 w-full object-cover rounded-lg mb-4"
              />

              <h3 className="text-white font-semibold">{doc.name}</h3>
              <p className="text-gray-400 text-sm mb-3">{doc.dept}</p>

              <button className="w-full bg-green-500 text-black py-2 rounded-md text-sm font-semibold hover:opacity-90">
                View Profile
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 🧪 LABS */}
      <section id="labs" className="relative mb-32 text-center">
        <div className="absolute inset-0 bg-green-500/5 blur-3xl"></div>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 relative z-10">
          Our State-of-the-Art{" "}
          <span className="text-green-400">Laboratories</span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto mb-12 relative z-10">
          Equipped with advanced medical technology, our labs ensure accurate
          diagnostics and reliable results for every patient.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          {[
            {
              name: "Radiology Lab",
              desc: "High-resolution imaging including X-rays, CT scans, and MRI for precise diagnosis.",
              img: "https://images.unsplash.com/photo-1581091012184-5caa7b66d2d1",
            },
            {
              name: "Pathology Lab",
              desc: "Comprehensive testing of blood, tissues, and fluids to detect diseases early.",
              img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
            },
            {
              name: "Microbiology Lab",
              desc: "Identification of infections and microorganisms for accurate treatment planning.",
              img: "https://images.unsplash.com/photo-1579154204601-01588f351e67",
            },
            {
              name: "Biochemistry Lab",
              desc: "Detailed chemical analysis of body fluids to monitor health conditions.",
              img: "https://images.unsplash.com/photo-1581093458791-9d15482442f7",
            },
          ].map((lab, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-[#0b1220]/80 backdrop-blur-xl border border-green-500/10 rounded-xl overflow-hidden shadow-lg hover:shadow-green-500/10 transition"
            >
              <img
                src={lab.img}
                alt={lab.name}
                className="h-48 w-full object-cover"
              />

              <div className="p-5 text-left">
                <h3 className="text-white font-semibold text-lg mb-2">
                  {lab.name}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed">
                  {lab.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-12 text-gray-400 text-sm relative z-10">
          Trusted by Thousands of Patients
        </p>
      </section>
    </Layout>
  );
}

export default Home;