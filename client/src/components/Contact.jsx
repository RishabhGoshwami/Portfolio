import React from "react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-50 text-center">
      <h2 className="text-3xl font-bold mb-10">Contact Us</h2>
      <form
        action="https://formspree.io/f/mnqepkqd"
        method="POST"
        className="max-w-lg mx-auto bg-white p-8 shadow-lg rounded-lg"
      >
        <input type="text" name="name" placeholder="Your Name" required className="w-full border p-3 mb-4 rounded" />
        <input type="email" name="email" placeholder="Your Email" required className="w-full border p-3 mb-4 rounded" />
        <textarea name="message" placeholder="Your Message" required className="w-full border p-3 mb-4 rounded"></textarea>
        <button type="submit" className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-lg w-full">
          Send Message
        </button>
      </form>
      <a
        href="https://wa.me/916307593809?text=Hi%20I%20need%20a%20website"
        className="inline-block mt-6 text-sky-500 font-semibold"
        target="_blank"
        rel="noreferrer"
      >
        📱 Chat on WhatsApp
      </a>
    </section>
  );
}
