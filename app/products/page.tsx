"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import "./products.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { products, categories } from "./products";

export default function ProductsPage() {
    const [selectedCategory, setSelectedCategory] = useState("all");

    const [selectedProduct, setSelectedProduct] = useState(products[0]);

    const filteredProducts = useMemo(() => {

        if (selectedCategory === "all") {

            return products;

        }

        return products.filter(

            product => product.category === selectedCategory

        );

    }, [selectedCategory]);

    return (

        <>

            <Navbar />

            {/* HERO */}

            <section className="page-hero products-hero">

                <div className="page-hero-overlay">

                    <div className="container">
                    <Reveal>
                    <div className="page-hero-content">

                        <span className="section-tag">

                            PRODUCT PORTFOLIO

                        </span>

                        <h1 className="page-hero-title">

                            Products We Source
                            <br />
                            & Deliver

                        </h1>

                        <p className="page-hero-description">

                        Explore our portfolio of engineering components sourced and manufactured through our network of qualified Indian manufacturing partners. Every product is supported by engineering review, quality assurance and global export coordination.

                        </p>

                    </div>
                    </Reveal>

                    </div>

                </div>

            </section>


            {/* ABOUT */}

            <section className="products-intro">

                <div className="container">

                    <div className="products-intro-grid">
                        <Reveal direction="left">
<Reveal>
                        <div className="products-intro-image">

                            <img
                                src="/images/products/product-network.jpg"
                                alt="Engineering Products"
                            />

                        </div></Reveal>
                        </Reveal>
                        <Reveal direction="right">

                        <div className="products-intro-content">

                            <span className="section-tag">

                                ABOUT OUR PRODUCTS

                            </span>

                            <h2 className="section-title">

                                Engineering Components
                                <br />
                                Built Around Your Requirements

                            </h2>

                            <p className="section-description">

                                Affinity International supplies a wide variety
                                of precision-engineered components through a
                                trusted manufacturing network across India.

                                Whether your requirement involves castings,
                                CNC machining, forgings, fabricated assemblies
                                or custom-engineered parts, we identify the right manufacturing partner and manage the complete sourcing process from engineering review to global delivery.

                            </p>

                        </div>
                        </Reveal>

                    </div>

                </div>

            </section>


            {/* PRODUCT CATEGORIES */}

            <section className="product-category-section" id="portfolio">

                <div className="container">
                    <Reveal>

                    <div className="section-header">

                        <span className="section-tag">

                            PRODUCT CATEGORIES

                        </span>

                        <h2 className="section-title">

                            Explore Our Product Portfolio

                        </h2>

                        <p className="section-description">

                            Browse the engineering products and industrial
                            components we regularly source and manufacture
                            for customers worldwide.

                        </p>

                    </div>
                    </Reveal>

                    <Reveal delay={0.2}>

                    <div className="category-filter">

                    {categories.map((category)=>(

                    <button

                    key={category.id}

                    className={selectedCategory===category.id ? "active" : ""}

                    onClick={()=>{

                    setSelectedCategory(category.id);

                    const firstProduct =

                    category.id==="all"

                    ? products[0]

                    : products.find(

                    product=>product.category===category.id

                    );

                    if(firstProduct){

                    setSelectedProduct(firstProduct);

                    }

                    }}

                    >

                    {category.label}

                    </button>

                    ))}

                    </div>
                    </Reveal>

                </div>

            </section>


            {/*================ PRODUCT GRID ================*/}

<section className="products-grid-section">

<div className="container">

<div className="products-grid">

{filteredProducts.map((product, index) => (

<Reveal
    key={product.id}
    delay={index * 0.08}
>

<div

key={product.id}

className="product-card primary-card"

onClick={()=>{

setSelectedProduct(product);

document

.getElementById("product-details")

?.scrollIntoView({

behavior:"smooth"

});

}}

>

<div className="product-image">

<img

src={product.image}

alt={product.title}

/>

</div>

<div className="product-content">

<h3 className="card-title">

{product.title}

</h3>

<p className="card-text">

{product.short}

</p>

<div className="product-tags">

<span>

{product.category}

</span>

</div>

<button>

Explore Product →

</button>

</div>

</div>
</Reveal>

))}

</div>

</div>

</section>

{/*================ PRODUCT DETAILS ================*/}

<section

className="product-details-section"

id="product-details"

>

<div className="container">

<div className="product-details-grid">

    {/* LEFT */}
    <Reveal direction="left">
    <div className="details-image">
        <img
            src={selectedProduct.image}
            alt={selectedProduct.title}
        />
    </div>
</Reveal>
    {/* RIGHT */}
    <Reveal direction="right">
    <div className="details-content">

        <span className="section-tag">
            PRODUCT DETAILS
        </span>

        <h2>{selectedProduct.title}</h2>

        <p className="details-description">
            {selectedProduct.description}
        </p>

        <div className="product-features">

            <h4>Key Features</h4>

            <div className="feature-list">

                {selectedProduct.features.map(feature => (
                    <span key={feature}>
                        {feature}
                    </span>
                ))}

            </div>

        </div>

        <div className="details-columns">

            <div className="details-column">

                <h4>Applications</h4>

                <ul>
                    {selectedProduct.applications.map(item => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>

            </div>

            <div className="details-column">

                <h4>Materials</h4>

                <ul>
                    {selectedProduct.materials.map(item => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>

            </div>

            <div className="details-column">

                <h4>Manufacturing</h4>

                <ul>
                    {selectedProduct.processes.map(item => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>

            </div>

        </div>

    </div>
</Reveal>
</div>


</div>

</section>


<section className="custom-product">

    <div className="container">
        <Reveal>

        <div className="custom-product-card">

            <div className="custom-left">

                <span className="section-tag">
                    CUSTOM MANUFACTURING
                </span>

                <h2 className="section-title">
                    Looking for a Product Not Listed?
                </h2>

                <p className="section-description">
                    We manufacture custom engineering components according to customer drawings, samples and technical specifications. From prototype development to full-scale production, Affinity International coordinates the complete manufacturing process through its trusted partner network while ensuring quality and export readiness.
                </p>

            </div>

            <div className="custom-right">

                <a
                    href="/contact"
                    className="btn btn-green"
                >
                    Request a Quote
                </a>

                <a
                    href="/contact"
                    className="btn btn-outline-light"
                >
                    Talk to Our Team
                </a>

            </div>

        </div>
</Reveal>
    </div>

</section>



            <Footer />

        </>

    );

}