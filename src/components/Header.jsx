import React from "react";
import { Menu } from "lucide-react";
import logo from "../assets/logo.png";
import name from "../assets/name.png";

export default function Header() {
  return (
    <header className="flex items-center justify-between px-6 py-3 shadow-md bg-blue-100 border-b-4 border-blue-400">
      {/* Left */}
      <div className="flex items-center gap-4">
        <Menu className="w-6 h-6 cursor-pointer" />
        <img src={logo} alt="Terndra" className="h-8" />
        <img src={name} alt="TERNDRA" className="h-10" />
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <button class="button">content</button>
        <button class="button">
          content
        </button>
        <button class="button">
          📱 Get the App
        </button>

        {/* Glow effect button */}
        <button class="button">Login / Signup</button>
      </div>
    </header>
  );
}
