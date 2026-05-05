import { Routes, Route } from "react-router-dom";

import Navbar from "./pages/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Team from "./pages/Team.jsx";
import Portfolio from "./pages/Portfolio.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";

import ResidentialDevelopment from "./pages/services/ResidentialDevelopment.jsx";
import CommercialProperties from "./pages/services/CommercialProperties.jsx";
import InvestmentAdvisory from "./pages/services/InvestmentAdvisory.jsx";
import PropertyManagement from "./pages/services/PropertyManagement.jsx";
import InteriorDesign from "./pages/services/InteriorDesign.jsx";


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<Team />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />

        {/* services mega menu */}
        <Route path="/services/residential-development" element={<ResidentialDevelopment />} />
        <Route path="/services/commercial-properties" element={<CommercialProperties />} />
        <Route path="/services/investment-advisory" element={<InvestmentAdvisory />} />
        <Route path="/services/property-management" element={<PropertyManagement />} />
        <Route path="/services/interior-design" element={<InteriorDesign />} />
      </Routes>
    </>
  );
}

export default App;