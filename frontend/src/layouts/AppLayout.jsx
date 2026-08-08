import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen bg-transparent">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
