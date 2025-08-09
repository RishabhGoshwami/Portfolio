import React from "react";

export default function Services() {
  const services = [
    { title: "Web Development", desc: "Modern, responsive websites for businesses." },
    { title: "SEO Optimization", desc: "Rank higher on Google & get more traffic." },
    { title: "Hosting Setup", desc: "Domain & hosting setup with zero hassle." }
  ];

  return (
    <section id="services" className="py-16 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-10">Our Services</h2>
      <div className="container mx-auto grid md:grid-cols-3 gap-8 px-4">
        {services.map((service, i) => (
          <div key={i} className="bg-white shadow-lg p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
            <p className="text-gray-600">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
