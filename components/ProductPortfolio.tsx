"use client";


const products = [
  {
    title: "Agricultural Equipment",
    image: "/images/products/agriculture.jpg",
    description:
      "Reliable agricultural implements and precision-engineered components designed for durability and field performance.",
    featured: true,
  },
  {
    title: "CNC Machined Components",
    image: "/images/products/cnc.jpg",
    description:
      "High-precision machined parts manufactured to tight tolerances for demanding engineering applications.",
  },
  {
    title: "Sheet Metal Components",
    image: "/images/products/sheet-metal.jpeg",
    description:
      "Laser cut, bent, welded, and fabricated sheet metal solutions built to customer specifications.",
  },
  {
    title: "Die Cast Components",
    image: "/images/products/die-cast.jpeg",
    description:
      "Precision aluminium and zinc die cast products with machining and finishing for industrial applications.",
  },
  {
    title: "Hydraulic Fittings",
    image: "/images/products/hydraulic.jpg",
    description:
      "Leak-tested hydraulic fittings manufactured to international standards for reliable performance.",
  },
];

export default function ProductPortfolio() {
  const featured = products.find((p) => p.featured);
  const others = products.filter((p) => !p.featured);

  return (
    <section className="product-section section">

      <div className="container">

        <div className="product-top">

          <div className="product-heading">

            <span className="section-tag">
              OUR PRODUCT PORTFOLIO
            </span>

            <h2 className="section-title">
              Products We Source & Manufacture
            </h2>

            <p className="section-description">
              Over the years, Affinity International has successfully delivered
              a diverse range of engineering components and industrial products
              through our trusted manufacturing network, providing reliable
              solutions tailored to customer drawings, specifications, and
              quality requirements.
            </p>

            <a href="/products" className="portfolio-btn">
              Explore Complete Portfolio →
            </a>

          </div>

          <div className="product-card featured-card">

            <div className="product-image">
            <img
                src={featured?.image}
                alt={featured?.title}
            />
            </div>

            <div className="product-card-content">

              <h3>{featured?.title}</h3>

              <p>{featured?.description}</p>

            </div>

          </div>

        </div>

        <div className="product-grid">

          {others.map((item) => (

            <div
              className="product-card"
              key={item.title}
            >

                <div className="product-image">
                <img
                    src={item.image}
                    alt={item.title}
                />
                </div>

              <div className="product-card-content">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}