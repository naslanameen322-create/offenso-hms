import Navbar from "../Navbar";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0b1220] text-gray-200">
      <Navbar />
      <main className="pt-24 pb-20 max-w-7xl mx-auto px-6">
        {children}
      </main>
    </div>
  );
}

export default MainLayout;
