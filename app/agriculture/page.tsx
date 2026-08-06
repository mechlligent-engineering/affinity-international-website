"use client";

import { useState } from "react";
import "./agriculture.css";
import { Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import {
  Tractor,
  Cog,
  Link,
  Target,
  Package,
  Cpu,
} from "lucide-react";
import Reveal from "@/components/Reveal";

const categories = [

{
title:"Tractor Components",
icon:<Tractor size={24}/>,
description:"Engineered tractor components manufactured to OEM specifications.",
components:[
"Engine Mounts",
"Axle Components",
"Hydraulic Parts",
"Steering Components",
"Chassis Parts"
],
materials:"Steel • Cast Iron • Aluminium",
process:"CNC Machining • Fabrication"
},

{
title:"Agricultural Implements",
icon:<Tractor size={24}/>,
description:"Components for tillage and agricultural implement systems.",
components:[
"Plough Parts",
"Cultivator Components",
"Harrow Parts",
"Seeder Parts",
"Rotary Tiller Parts"
],
materials:"Steel • Alloy Steel",
process:"Forging • Machining"
},

{
title:"Gearbox Components",
icon:<Cog size={24}/>,
description:"Precision gearbox components and machined assemblies.",
components:[
"Gears",
"Shafts",
"Gear Housings",
"Bearing Seats",
"Gearbox Covers"
],
materials:"Alloy Steel • Cast Iron",
process:"CNC Machining • Heat Treatment"
},

{
title:"Transmission Parts",
icon:<Cog size={24}/>,
description:"Reliable transmission components for agricultural machinery.",
components:[
"Transmission Gears",
"Splined Shafts",
"Couplings",
"Bushes",
"Drive Components"
],
materials:"Steel • Hardened Steel",
process:"Turning • Grinding"
},

{
title:"Linkage Components",
icon:<Link size={24}/>,
description:"Three-point linkage and hitch system components.",
components:[
"Lift Arms",
"Hitch Pins",
"Ball Joints",
"Clevis Parts",
"Linkage Assemblies"
],
materials:"Carbon Steel",
process:"Forging • Welding"
},

{
title:"Precision Agricultural Components",
icon:<Target size={24}/>,
description:"High precision machined components for modern farming equipment.",
components:[
"Precision Bushes",
"Spacers",
"Sensor Mounts",
"CNC Turned Parts",
"Custom Machined Parts"
],
materials:"Steel • Aluminium",
process:"CNC Milling • Turning"
},

{
title:"OEM Replacement Components",
icon:<Package size={24}/>,
description:"Replacement components manufactured to OEM specifications.",
components:[
"Replacement Parts",
"Wear Parts",
"Service Kits",
"OEM Assemblies",
"Export Parts"
],
materials:"Steel • Rubber • Plastics",
process:"Assembly • Inspection"
},

{
title:"Custom Agricultural Machinery Parts",
icon:<Cpu size={24}/>,
description:"Custom engineered parts manufactured from customer drawings.",
components:[
"Prototype Parts",
"Fabricated Parts",
"Custom Assemblies",
"Laser Cut Parts",
"Welded Components"
],
materials:"As per Drawing",
process:"Custom Manufacturing"
}

];

export default function AgriculturePage(){

const [selectedCategory, setSelectedCategory] =
    useState<typeof categories[0] | null>(null);
return(

<>

<Navbar/>

{/*==================================
HERO
==================================*/}
<Reveal>
<section className="page-hero agri-hero">

<div className="page-hero-overlay">

<div className="container">
<div className="page-hero-content">

<span className="section-tag">
Primary Specialization
</span>

<h1 className="page-hero-title">

Precision Agricultural
<br/>
Engineering Components

</h1>

<p className="page-hero-description">

Affinity International provides precision agricultural engineering components through a trusted network of qualified manufacturing partners, supported by engineering sourcing, production coordination, quality assurance and global export management.

</p>

</div>

</div>
</div>

</section>
</Reveal>

{/*==================================
MARKET HIGHLIGHT
==================================*/}

<section className="market-highlight">

    <div className="container">
        <Reveal>

        <div className="market-card">

            <div className="market-icon">

                <Star size={26} strokeWidth={2.2} />

            </div>

            <div className="market-content">

                <h3>
                    Our strongest market segment
                </h3>

                <p>
                    Agricultural engineering is where we have the deepest
                    expertise — while the same engineering, sourcing,
                    manufacturing and quality standards extend across
                    multiple industries.
                </p>

            </div>
            

        </div>
        </Reveal>

    </div>

</section>

{/*==================================
COMPONENTS
==================================*/}

<section className="component-section">

<div className="container">

<div className="section-header">

<span className="section-tag">
AGRICULTURAL COMPONENTS
</span>

<h2 className="section-title">

8 Specialized Agricultural
<br/>
Component Categories

</h2>

<p className="section-description">

From tractor assemblies to precision agricultural components, Affinity International delivers OEM-quality engineering solutions through its qualified manufacturing partner network for agricultural equipment companies worldwide.

</p>

</div>

<div className="component-grid">

{categories.map((item,index)=>(

<Reveal
key={item.title}
delay={index * 0.08}
>

<div
className="component-card primary-card"
key={item.title}
>

<div className="component-icon">

{item.icon}

</div>

<h3 className="card-title">

{item.title}

</h3>

<p className="card-text">

{item.description}

</p>

<button
className="view-btn"
onClick={() => setSelectedCategory(item)}
>

View Components →

</button>

</div>
</Reveal>
))}

</div>
</div>


</section>


{/* ==================================
    MATERIALS
================================== */}

<section className="materials-section">

    <div className="container">
<Reveal>

       <div className="section-header">

            <span className="section-tag">
                MATERIALS
            </span>

            <h2 className="section-title">
                Materials for Agricultural Applications
            </h2>

            <p className="section-description">
                Agricultural machinery operates in demanding environments.
                We manufacture components using durable engineering materials
                suited for heavy-duty field applications.
            </p>

        </div>

        <div className="materials-grid">
<Reveal delay={0.1}>
            <div className="material-card">

                <h3>Metals</h3>

                <ul>
                    <li>Mild Steel</li>
                    <li>Stainless Steel</li>
                    <li>Carbon Steel</li>
                    <li>Cast Iron</li>
                    <li>Ductile Iron</li>
                    <li>Aluminium</li>
                    <li>Brass</li>
                    <li>Copper</li>
                </ul>

            </div>
</Reveal>
<Reveal delay={0.2}>

            <div className="material-card">

                <h3 className="card-title">Engineering Plastics</h3>

                <ul>
                    <li>Nylon</li>
                    <li>ABS</li>
                    <li>Polypropylene (PP)</li>
                    <li>HDPE</li>
                    <li>Delrin</li>
                    <li>POM</li>
                </ul>

            </div>
</Reveal>
<Reveal delay={0.3}>
            <div className="material-card">

                <h3 className="card-title">Rubber & Elastomers</h3>

                <ul>
                    <li>Natural Rubber</li>
                    <li>EPDM</li>
                    <li>Silicone</li>
                    <li>Nitrile (NBR)</li>
                    <li>Neoprene</li>
                </ul>

            </div>
</Reveal>
        </div>
</Reveal>
    </div>

</section>

{selectedCategory && (

<div
className="modal-overlay"
onClick={() => setSelectedCategory(null)}
>

<div
className="component-modal"
onClick={(e)=>e.stopPropagation()}
>

<button
className="modal-close"
onClick={() => setSelectedCategory(null)}
>

×

</button>

<span className="section-tag">

Component Details

</span>

<h2>

{selectedCategory.title}

</h2>

<p>

{selectedCategory.description}

</p>

<div className="expand-block">

<h4>

Typical Components

</h4>

<ul>

{selectedCategory.components.map(component=>(

<li key={component}>

{component}

</li>

))}

</ul>

</div>

<div className="expand-block">

<h4>

Materials

</h4>

<p>

{selectedCategory.materials}

</p>

</div>

<div className="expand-block">

<h4>

Manufacturing Processes
</h4>

<p>

{selectedCategory.process}

</p>

</div>

</div>

</div>

)}

{/*==================================
WHY GLOBAL BUYERS CHOOSE AFFINITY
==================================*/}

<section className="trust-section">

  <div className="container">

    <Reveal>

      <div className="section-header">

        <span className="section-tag">
          WHY GLOBAL BUYERS CHOOSE AFFINITY
        </span>

        <h2 className="section-title">
          From Engineering Review to Global Delivery
        </h2>

        <p className="section-description">

          Every agricultural engineering project is managed through a
          single point of contact. From technical review and supplier
          selection to production coordination, quality inspection and
          export documentation, Affinity International manages every
          stage through its qualified manufacturing partner network.

        </p>

      </div>

    </Reveal>

    <div className="trust-grid">

    {/* ---------- First Row ---------- */}

    <Reveal delay={0.05}>
        <div className="trust-card">
            <h3>Engineering Review</h3>
            <p>
                Technical evaluation of drawings, materials,
                tolerances and manufacturing feasibility before
                production begins.
            </p>
        </div>
    </Reveal>

    <Reveal delay={0.1}>
        <div className="trust-card">
            <h3>Qualified Manufacturing Partners</h3>
            <p>
                Projects are matched with carefully selected
                manufacturing partners based on capability,
                capacity and product requirements.
            </p>
        </div>
    </Reveal>

    <Reveal delay={0.15}>
        <div className="trust-card">
            <h3>Production Coordination</h3>
            <p>
                We coordinate manufacturing schedules,
                communication and project execution to ensure
                smooth delivery.
            </p>
        </div>
    </Reveal>

</div>

<div className="trust-grid-bottom">

    <Reveal delay={0.2}>
        <div className="trust-card">
            <h3>Quality Inspection</h3>
            <p>
                Components are inspected at critical stages to
                verify compliance with customer specifications
                before shipment.
            </p>
        </div>
    </Reveal>

    <Reveal delay={0.25}>
        <div className="trust-card">
            <h3>Export Documentation & Logistics</h3>
            <p>
                Complete export documentation, packaging,
                logistics coordination and international
                shipping support.
            </p>
        </div>
    </Reveal>
</div>
</div>
</section>



<Footer/>

</>

);

}