import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/landing-page/navbar";
import Hero from "./components/landing-page/hero";
import NextDestination from "./components/landing-page/next-destination";
import MobileApp from "./components/landing-page/mobile-app";
import Footer from "./components/landing-page/footer";
import EnterprisePartner from "./components/landing-page/enterprise-partner";
import DashboardLayout from "./components/dashboard/dashboard-layout";
import Wallet from "./pages/Wallet";


// Landing Page Component
const LandingPage = () => (
  <>
    <Navbar />
    <Hero />
    <NextDestination />
    <MobileApp />
    <EnterprisePartner />
    <Footer />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
       
        <Route path="/" element={<LandingPage />} />

       
        <Route element={<DashboardLayout />}>
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/explore" element={<div>Explore Page</div>} />
          <Route path="/bookings" element={<div>Bookings Page</div>} />
          <Route path="/rides" element={<div>Rides Page</div>} />
          <Route path="/profile" element={<div>Profile Page</div>} />
          <Route path="/settings" element={<div>Settings Page</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
