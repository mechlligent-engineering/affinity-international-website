"use client";

import {
  Cog,
  ShieldCheck,
  ClipboardCheck,
  Boxes,
  Globe2,
  Clock3,
} from "lucide-react";
import Reveal from "./Reveal";

const reasons = [
  {
    icon: <Cog size={24} />,
    title: "Engineering Expertise",
    desc: "Technical review of drawings, materials and manufacturing requirements for reliable production.",
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Trusted Manufacturing Network",
    desc: "Carefully evaluated manufacturing partners delivering consistent quality and reliable production.",
  },
  {
    icon: <ClipboardCheck size={24} />,
    title: "Quality Assurance",
    desc: "Every component is inspected to ensure compliance with customer specifications before shipment.",
  },
  {
    icon: <Boxes size={24} />,
    title: "End-to-End Project Management",
    desc: "From sourcing and production coordination to export logistics, every stage is managed through one trusted partner.",
  },
  {
    icon: <Globe2 size={24} />,
    title: "Global Export Support",
    desc: "Complete documentation, packaging, logistics coordination and worldwide shipping support.",
  },
  {
    icon: <Clock3 size={24} />,
    title: "Reliable On-Time Delivery",
    desc: "Production schedules are continuously monitored to meet committed delivery timelines.",
  },
];

export default function WhyChoose() {
  return (
    <section className="whychoose" id="whychoose">
      <div className="container">
<Reveal>

        <div className="why-header">

          <span className="section-tag">
            WHY CHOOSE AFFINITY
          </span>

          <h2 className="section-title why-title">
            Engineering Partnerships That Deliver
          </h2>


        </div>
</Reveal>
        <div className="why-grid">

          {reasons.map((item, index) => (
<Reveal
    key={item.title}
    delay={index * 0.1}
>
            <div
              className="why-card"
              key={item.title}
            >

              <div className="why-icon">

                {item.icon}

              </div>

              <h3>{item.title}</h3>

              <p className="section-description why-description">{item.desc}</p>

            </div>
</Reveal>
          ))}

        </div>

      </div>
    </section>
  );
}