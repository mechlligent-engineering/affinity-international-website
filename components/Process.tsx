export default function Process() {

const steps = [
"Customer Requirements",
"Engineering Review",
"Manufacturer Selection",
"Quotation",
"Production Planning",
"Manufacturing",
"Quality Inspection",
"Assembly",
"Packaging",
"Export",
"International Shipping",
"Customer Delivery"
];

return(



<section className="process reveal">

<div className="container">

<span className="eyebrow">
OUR PROCESS
</span>

<h2>
From Engineering Requirements to Global Delivery
</h2>

<p className="process-intro">
We manage every stage of the manufacturing journey, providing a
single point of contact from the initial inquiry to the final
international shipment.
</p>

<div className="process-grid">

{steps.map((step,index)=>(

<div
key={index}
className="process-card"
>

<div className="step-number">
{index+1}
</div>

<h3>{step}</h3>

</div>

))}

</div>

</div>

</section>

)

}