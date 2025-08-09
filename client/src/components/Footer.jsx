import React from "react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-6 text-center">
      <p>© {new Date().getFullYear()} WebGrow Agency. All rights reserved.</p>
    </footer>
  );
}
