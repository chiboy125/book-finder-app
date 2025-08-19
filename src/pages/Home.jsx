import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedBooks from "../components/FeaturedBooks";
import About from "../components/About";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Featured Books */}
      <FeaturedBooks />

      {/* About Section */}
      <About />

      {/* Footer */}
      <Footer />
    </div>
  );
}
