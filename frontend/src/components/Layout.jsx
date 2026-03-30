import Navbar from "./Navbar";

function Layout({ children }) {
  return (
    <div className="min-h-screen bg-darkBg text-textMain">
      <Navbar />
      <div className="p-6 max-w-7xl mx-auto">
  {children}
</div>

    </div>
  );
}

export default Layout;