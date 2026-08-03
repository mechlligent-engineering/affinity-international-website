export const categories = [
  { id: "all", label: "All Products" },
  { id: "agriculture", label: "Agriculture" },
  { id: "cnc", label: "CNC Machining" },
  { id: "castings", label: "Castings" },
  { id: "forgings", label: "Forgings" },
  { id: "sheet-metal", label: "Sheet Metal" },
  { id: "hydraulic", label: "Hydraulic" },
  { id: "marine", label: "Marine" },
  { id: "industrial", label: "Industrial" },
];

export const products = [

/* AGRICULTURE */

{
id:1,
category:"agriculture",
title:"Agricultural Equipment",
image:"/images/products/agriculture.jpg",
short:"High quality agricultural machinery and engineered components.",
description:"Reliable agricultural equipment manufactured for modern farming applications.",
applications:["Agriculture","Farming","OEM"],
materials:["Steel","Cast Iron"],
processes:["Machining","Fabrication","Assembly"],
features:["Heavy Duty","Long Life","Corrosion Resistant"]
},

{
id:2,
category:"agriculture",
title:"Rotavator Blades",
image:"/images/products/rotavator.jpg",
short:"Precision heat-treated blades for agricultural tillers.",
description:"Manufactured using premium alloy steel with excellent wear resistance.",
applications:["Agriculture"],
materials:["Alloy Steel"],
processes:["Forging","Heat Treatment"],
features:["High Strength","Wear Resistant"]
},

{
id:3,
category:"agriculture",
title:"Cultivator Components",
image:"/images/products/cultivator.jpg",
short:"Durable cultivator assemblies.",
description:"Engineered cultivator components built for demanding field operations.",
applications:["Agriculture"],
materials:["Steel"],
processes:["Fabrication"],
features:["Durable","Reliable"]
},

{
id:4,
category:"agriculture",
title:"Tractor Linkage Parts",
image:"/images/products/tractor-linkage.jpg",
short:"Precision linkage systems.",
description:"Manufactured according to OEM specifications.",
applications:["Agriculture"],
materials:["Forged Steel"],
processes:["Machining"],
features:["OEM Quality"]
},

/* CNC */

{
id:5,
category:"cnc",
title:"CNC Machined Components",
image:"/images/products/cnc.jpg",
short:"High precision machined components.",
description:"Advanced CNC turned and milled parts manufactured to customer drawings.",
applications:["Automotive","Industrial","Marine"],
materials:["SS","MS","Aluminium","Brass"],
processes:["Turning","Milling","Grinding"],
features:["Tight Tolerance","Excellent Finish"]
},

{
id:6,
category:"cnc",
title:"Precision Shafts",
image:"/images/products/shaft.jpg",
short:"Precision engineered shafts.",
description:"Manufactured for automotive and industrial applications.",
applications:["Automotive"],
materials:["Steel"],
processes:["Turning"],
features:["Precision"]
},

{
id:7,
category:"cnc",
title:"Bushes & Sleeves",
image:"/images/products/bush.jpg",
short:"Machined bushes and sleeves.",
description:"High precision cylindrical components.",
applications:["Industrial"],
materials:["Bronze","Steel"],
processes:["Turning"],
features:["Long Life"]
},

{
id:8,
category:"cnc",
title:"Flanges",
image:"/images/products/flange.jpg",
short:"Industrial machined flanges.",
description:"Precision flanges built to international standards.",
applications:["Oil & Gas"],
materials:["Carbon Steel"],
processes:["Machining"],
features:["Leak Proof"]
},

/* CASTINGS */

{
id:9,
category:"castings",
title:"Die Cast Components",
image:"/images/products/die-cast.jpeg",
short:"High quality aluminium die cast parts.",
description:"Precision die cast products with machining support.",
applications:["Automotive"],
materials:["Aluminium"],
processes:["Die Casting"],
features:["Light Weight"]
},

{
id:10,
category:"castings",
title:"Sand Castings",
image:"/images/products/sand-casting.jpg",
short:"Heavy duty sand cast products.",
description:"Manufactured for industrial machinery.",
applications:["Industrial"],
materials:["Cast Iron"],
processes:["Casting"],
features:["Strong"]
},

{
id:11,
category:"castings",
title:"Investment Castings",
image:"/images/products/investment.jpg",
short:"Precision investment castings.",
description:"Complex shapes with excellent finish.",
applications:["Industrial"],
materials:["SS"],
processes:["Investment Casting"],
features:["Excellent Finish"]
},

{
id:12,
category:"castings",
title:"Pump Housings",
image:"/images/products/pump.jpg",
short:"Industrial pump housings.",
description:"Manufactured for heavy engineering.",
applications:["Pumps"],
materials:["Cast Iron"],
processes:["Casting"],
features:["Heavy Duty"]
},

/* FORGINGS */

{
id:13,
category:"forgings",
title:"Forged Components",
image:"/images/products/forged.jpg",
short:"Closed die forged parts.",
description:"High strength forged engineering products.",
applications:["Industrial"],
materials:["Steel"],
processes:["Forging"],
features:["High Strength"]
},

{
id:14,
category:"forgings",
title:"Forged Shafts",
image:"/images/products/forged-shaft.jpg",
short:"Forged shafts.",
description:"Heavy engineering shafts.",
applications:["Automotive"],
materials:["Steel"],
processes:["Forging"],
features:["Durable"]
},

{
id:15,
category:"forgings",
title:"Gear Blanks",
image:"/images/products/gear.jpg",
short:"Forged gear blanks.",
description:"Precision gear blanks.",
applications:["Industrial"],
materials:["Steel"],
processes:["Forging"],
features:["High Accuracy"]
},

{
id:16,
category:"forgings",
title:"Forged Rings",
image:"/images/products/rings.jpg",
short:"Forged industrial rings.",
description:"High precision rings.",
applications:["Industrial"],
materials:["Steel"],
processes:["Forging"],
features:["Reliable"]
},

/* SHEET METAL */

{
id:17,
category:"sheet-metal",
title:"Sheet Metal Components",
image:"/images/products/sheet-metal.jpeg",
short:"Laser cut fabricated products.",
description:"Precision fabricated sheet metal components.",
applications:["Electrical"],
materials:["GI","SS"],
processes:["Laser Cutting","Bending"],
features:["High Precision"]
},

{
id:18,
category:"sheet-metal",
title:"Laser Cut Parts",
image:"/images/products/laser.jpg",
short:"Laser cut engineering components.",
description:"Manufactured with high accuracy.",
applications:["Industrial"],
materials:["Steel"],
processes:["Laser Cutting"],
features:["Smooth Finish"]
},

{
id:19,
category:"sheet-metal",
title:"Precision Brackets",
image:"/images/products/bracket.jpg",
short:"Industrial brackets.",
description:"Fabricated mounting brackets.",
applications:["Industrial"],
materials:["Steel"],
processes:["Fabrication"],
features:["Strong"]
},

{
id:20,
category:"sheet-metal",
title:"Fabricated Assemblies",
image:"/images/products/fabrication.jpg",
short:"Custom fabricated assemblies.",
description:"Built according to drawings.",
applications:["Industrial"],
materials:["Steel"],
processes:["Welding"],
features:["OEM"]
},

/* HYDRAULIC */

{
id:21,
category:"hydraulic",
title:"Hydraulic Fittings",
image:"/images/products/hydraulic.jpg",
short:"Leak tested hydraulic fittings.",
description:"Reliable fittings manufactured to international standards.",
applications:["Hydraulics"],
materials:["Steel"],
processes:["Machining"],
features:["Leak Proof"]
},

{
id:22,
category:"hydraulic",
title:"Hydraulic Adapters",
image:"/images/products/adapter.jpg",
short:"Precision hydraulic adapters.",
description:"Manufactured for hydraulic systems.",
applications:["Hydraulics"],
materials:["Steel"],
processes:["Turning"],
features:["Precision"]
},

{
id:23,
category:"hydraulic",
title:"Hose Connectors",
image:"/images/products/hose.jpg",
short:"Industrial hose connectors.",
description:"Reliable fluid connectors.",
applications:["Industrial"],
materials:["Brass"],
processes:["Machining"],
features:["Reliable"]
},

{
id:24,
category:"hydraulic",
title:"Precision Couplings",
image:"/images/products/coupling.jpg",
short:"High pressure couplings.",
description:"Manufactured for hydraulic systems.",
applications:["Hydraulics"],
materials:["Steel"],
processes:["Machining"],
features:["Heavy Duty"]
},

/* MARINE */

{
id:25,
category:"marine",
title:"Marine Hardware",
image:"/images/products/marine.jpg",
short:"Marine engineering hardware.",
description:"Corrosion resistant marine products.",
applications:["Marine"],
materials:["SS316"],
processes:["Machining"],
features:["Salt Resistant"]
},

{
id:26,
category:"marine",
title:"Marine Fittings",
image:"/images/products/marine-fitting.jpg",
short:"Precision marine fittings.",
description:"Built for marine applications.",
applications:["Marine"],
materials:["SS316"],
processes:["Casting"],
features:["Long Life"]
},

{
id:27,
category:"marine",
title:"Propeller Shaft Components",
image:"/images/products/propeller.jpg",
short:"Marine propulsion components.",
description:"Precision machined marine shafts.",
applications:["Marine"],
materials:["Steel"],
processes:["Machining"],
features:["High Precision"]
},

{
id:28,
category:"marine",
title:"Pump Components",
image:"/images/products/pump-components.jpg",
short:"Marine pump components.",
description:"Reliable marine pump parts.",
applications:["Marine"],
materials:["Bronze"],
processes:["Casting"],
features:["Reliable"]
},

/* INDUSTRIAL */

{
id:29,
category:"industrial",
title:"Industrial Fasteners",
image:"/images/products/fastener.jpg",
short:"OEM fasteners.",
description:"Industrial fastening solutions.",
applications:["Industrial"],
materials:["Steel"],
processes:["Cold Forging"],
features:["High Strength"]
},

{
id:30,
category:"industrial",
title:"Custom Engineered Components",
image:"/images/products/custom.jpg",
short:"Built according to customer drawings.",
description:"Complete custom manufacturing solutions for OEMs.",
applications:["All Industries"],
materials:["As Required"],
processes:["Custom"],
features:["Made to Order"]
}

];