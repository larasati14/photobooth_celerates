import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Packages from "./pages/Packages";
import PackageDetail from "./pages/PackageDetail";
import Gallery from "./pages/Gallery";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/packages">Packages</Link> |{" "}
        <Link to="/gallery">Gallery</Link> |{" "}
        <Link to="/contact">Contact</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:id" element={<PackageDetail />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer className="footer">

  <div className="footer-container">

    <div className="footer-section">
      <h2>Miuw Photobooth</h2>

      <p>
        Capture your beautiful moments with
        modern photobooth experience ✨
      </p>
    </div>

    <div className="footer-section">
      <h3>Quick Links</h3>

      <a href="/">Home</a>
      <a href="/packages">Packages</a>
      <a href="/gallery">Gallery</a>
      <a href="/contact">Contact</a>
    </div>

    <div className="footer-section">
      <h3>Contact</h3>

      <p>Surabaya, Indonesia</p>
      <p>+62 812-3456-7890</p>
      <p>miuwphotobooth@gmail.com</p>
    </div>

    <div className="footer-section">
      <h3>Newsletter</h3>

      <input
        type="text"
        placeholder="Enter your email..."
        className="footer-input"
      />

      <button className="footer-btn">
        Subscribe
      </button>
    </div>

  </div>

  <div className="footer-bottom">
    © 2026 Miuw Photobooth. All Rights Reserved.
  </div>

</footer>
    </BrowserRouter>
  );
}

export default App;