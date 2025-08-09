import React from "react";
import p2 from "../assets/p2.jpg";
import overview from "../assets/overview.jpg";
import mern1 from "../assets/mern1.jpg";
import mern2 from "../assets/mern2.png";

export default function Portfolio() {
  const projects = [
    { name: "Nirala World", img: p2, link: "https://real-estate-leads-8ig5.onrender.com/" },
    { name: "Pataliputra Signature Park", img: overview, link: "https://www.pataliputra.org.in/" },
    { name: "MERN Project 1", img: mern1, link: "https://frontend-major-project.vercel.app/" },
    { name: "MERN Project 2", img: mern2, link: "https://virtualassistant-j5gu.onrender.com" }
  ];

  return (
    <section id="portfolio" className="py-16 text-center">
      <h2 className="text-3xl font-bold mb-10">Our Portfolio</h2>
      <div className="container mx-auto grid md:grid-cols-4 gap-6 px-4">
        {projects.map((p, i) => (
          <a
            key={i}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            className="block group"
          >
            <img
              src={p.img}
              alt={p.name}
              className="rounded-lg shadow-lg group-hover:opacity-80 transition object-cover h-48 w-full"
            />
            <h3 className="mt-3 font-semibold">{p.name}</h3>
          </a>
        ))}
      </div>
    </section>
  );
}
