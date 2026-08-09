import { useState } from "react";
import CertiportCert from "../assets/certs/Certiport.png";

const certs = [
  {
    name: "IT Specialist - Artificial Intelligence",
    issuer: "Certiport, a Pearson VUE business",
    year: "2026",
    image: CertiportCert,
  },
];

function Certifications() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="section" id="certifications">
      <h2 className="section-title">Certifications</h2>
      <div className="certs-grid">
        {certs.map((c) => (
          <div className="cert-card" key={c.name} onClick={() => setSelected(c)}>
            <div className="cert-image-wrapper">
              <img src={c.image} alt={c.name} className="cert-image" />
            </div>
            <h3>{c.name}</h3>
            <p>{c.issuer}</p>
            <span className="cert-year">{c.year}</span>
          </div>
        ))}
      </div>

      {selected && (
        <div className="lightbox-overlay" onClick={() => setSelected(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setSelected(null)}>
              ✕
            </button>
            <img src={selected.image} alt={selected.name} className="lightbox-image" />
            <p className="lightbox-caption">{selected.name}</p>
          </div>
        </div>
      )}
    </section>
  );
}

export default Certifications;