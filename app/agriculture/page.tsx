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
title:"OEM Agricultural Spare Parts",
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
    const [openCard,setOpenCard] = useState<number | null>(null);

    const toggleCard = (index:number)=>{
    setOpenCard(openCard===index ? null : index);
};

return(

<>

<Navbar/>

{/*==================================
HERO
==================================*/}

<section className="agri-hero">

<div className="agri-overlay">

<div className="agri-container">

<span className="agri-eyebrow">
Primary Specialization
</span>

<h1>

Precision Agricultural
<br/>
Engineering Components

</h1>

<p>

Affinity International supplies precision agricultural
machinery components for OEMs and global manufacturers,
supported by engineering sourcing, manufacturing,
quality assurance and worldwide export coordination.

</p>

</div>

</div>

</section>


{/*==================================
MARKET HIGHLIGHT
==================================*/}

<section className="market-highlight">

    <div className="agri-container">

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

    </div>

</section>

{/*==================================
COMPONENTS
==================================*/}

<section className="component-section">

<div className="agri-container">

<div className="section-heading">

<span>
AGRICULTURAL COMPONENTS
</span>

<h2>

8 Specialized Agricultural
<br/>
Component Categories

</h2>

<p>

From tractor assemblies to precision agricultural
components, we manufacture and source OEM-quality
parts for global agricultural equipment companies.

</p>

</div>

<div className="component-grid">

{categories.map((item,index)=>(

<div
className={`component-card ${openCard===index ? "active" : ""}`}
key={item.title}
>

<div className="component-icon">

{item.icon}

</div>

<h3>

{item.title}

</h3>

<p>

{item.description}

</p>

<button
className="view-btn"
onClick={()=>toggleCard(index)}
>

{openCard===index ?

"Show Less ↑"

:

"View Components →"

}

</button>

{openCard===index &&(

<div className="expanded-content">

<div className="expand-block">

<h4>

Manufactured Components

</h4>

<ul>

{item.components.map((component)=>(

<li key={component}>

✓ {component}

</li>

))}

</ul>

</div>

<div className="expand-block">

<h4>

Materials

</h4>

<p>

{item.materials}

</p>

</div>

<div className="expand-block">

<h4>

Manufacturing

</h4>

<p>

{item.process}

</p>

</div>

</div>

)}

</div>

))}

</div>
</div>


</section>


{/* ==================================
    MATERIALS
================================== */}

<section className="materials-section">

    <div className="agri-container">

        <div className="section-heading">

            <span className="section-eyebrow">
                MATERIALS
            </span>

            <h2>
                Materials for Agricultural Applications
            </h2>

            <p>
                Agricultural machinery operates in demanding environments.
                We manufacture components using durable engineering materials
                suited for heavy-duty field applications.
            </p>

        </div>

        <div className="materials-grid">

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

            <div className="material-card">

                <h3>Engineering Plastics</h3>

                <ul>
                    <li>Nylon</li>
                    <li>ABS</li>
                    <li>Polypropylene (PP)</li>
                    <li>HDPE</li>
                    <li>Delrin</li>
                    <li>POM</li>
                </ul>

            </div>

            <div className="material-card">

                <h3>Rubber & Elastomers</h3>

                <ul>
                    <li>Natural Rubber</li>
                    <li>EPDM</li>
                    <li>Silicone</li>
                    <li>Nitrile (NBR)</li>
                    <li>Neoprene</li>
                </ul>

            </div>

        </div>

    </div>

</section>




<Footer/>

</>

);

}