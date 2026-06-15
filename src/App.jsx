import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Business from "./components/Business";
import Billing from "./components/Billing";
import CardDeal from "./components/CardDeal";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="w-full overflow-hidden bg-[#00060e]">
      <div className="px-0 sm:px-0 mx-auto">
        <Navbar />
      </div>

      <div>
        <Hero />
      </div>
      <div className="bg-primary">
        <Stats />
      </div>
      <div className="bg-[#00060e]">
        <Business />
        <Billing />
        <CardDeal />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </div>
  );
}

export default App;
