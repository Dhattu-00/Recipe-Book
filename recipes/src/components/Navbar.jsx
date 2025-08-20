// src/components/Navbar.jsx
"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <div className="text-xl font-bold">🍴 BiteBliss</div>
      <ul className="flex gap-9 font-bold">
        <li><Link href="/">Home</Link></li>
        <li><Link href="/recipes">Recipes</Link></li>
        <li><Link href="/about">About</Link></li>
        <li><Link href="/setting">Settings</Link></li>
      </ul>
    </nav>
  );
}
