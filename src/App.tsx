import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import PropertyDetails from "./pages/PropertyDetails";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const App = () => {
  return (
    <Router>
      <main className="flex flex-col min-h-screen bg-slate-50 text-slate-900 font-sans">
        {/* Header */}
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
        </Routes>

        {/* Footer */}
        <Footer />
      </main>
    </Router>
  );
};

export default App;
