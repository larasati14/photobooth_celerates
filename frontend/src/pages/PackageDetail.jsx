import { useParams, useNavigate } from "react-router-dom";
import packages from "../data/packages";

function PackageDetail() {
  const { id } = useParams();

  const navigate = useNavigate();

  const selectedPackage = packages.find(
    (item) => item.id === parseInt(id)
  );

  return (
    <div className="detail-page">

      <div className="detail-box">

        <button
          onClick={() => navigate(-1)}
          className="back-btn"
        >
          ← Back
        </button>

        <h1>{selectedPackage.name}</h1>

        <br />

        <p>
          Price: Rp {selectedPackage.price}
        </p>

        <br />

        <p>{selectedPackage.description}</p>

        <br />

        <h3>Benefit Package:</h3>

        <ul>
          {selectedPackage.benefits.map((benefit, index) => (
            <li key={index}>
              {benefit}
            </li>
          ))}
        </ul>

        <br />

        <h3>Example Photo Results:</h3>

        <div className="detail-gallery">

          {selectedPackage.photos.map((photo, index) => (
            <img
              key={index}
              src={photo}
              alt="package"
            />
          ))}

        </div>

      </div>

    </div>
  );
}

export default PackageDetail;