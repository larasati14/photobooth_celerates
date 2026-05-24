import { useState } from "react";
import { Link } from "react-router-dom";
import packages from "../data/packages";

function Packages() {
  const [search, setSearch] = useState("");

  const filteredPackages = packages.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">Photobooth Packages</h1>

      <input
        type="text"
        placeholder="Search package..."
        className="search-input"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="package-grid">
        {filteredPackages.map((item) => (
          <div className="package-card" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>Price: Rp {item.price}</p>

            <Link
              to={`/packages/${item.id}`}
              className="detail-btn"
            >
              View Detail
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Packages;