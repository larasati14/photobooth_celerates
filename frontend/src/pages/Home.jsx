import { Link } from "react-router-dom";
import { FaCameraRetro } from "react-icons/fa";

function Home() {
  return (
    <section className="hero">

      <div className="hero-content">

        <div className="camera-icon">
          <FaCameraRetro />
        </div>

        <h1>
          Miuw Photobooth ✨
        </h1>

        <p>
          Capture your special moments with
          modern, aesthetic, and unforgettable
          photobooth experience.
        </p>

        <div className="hero-buttons">

          <Link
            to="/packages"
            className="hero-btn"
          >
            Pilih Paket Favoritmu
          </Link>

          <Link
            to="/gallery"
            className="hero-btn secondary-btn"
          >
            Lihat Gallery
          </Link>

        </div>

      </div>

    </section>
  );
}

export default Home;  