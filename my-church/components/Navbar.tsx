"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  id: string;
  label: string;
  pathname: string;
};

const navItems: NavItem[] = [
  { id: "home", label: "Home", pathname: "/" },
  { id: "about", label: "About", pathname: "/about" },
  { id: "events", label: "Events", pathname: "/events" },
  { id: "media", label: "Media", pathname: "/media" },
  { id: "contact", label: "Contact", pathname: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const tooglemenu = () => setIsOpen(!isOpen);

  return (
    <nav className="w-full fixed bg-white/80 backdrop-blur-xl shadow-md top-0 z-50 p-4">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center py-2">
          <div className="font-bold text-xl">
            <Link href="/">AGOM</Link>
          </div>

          <div className="hidden md:flex space-x-6 font-medium">
            {navItems.map((item) => (
              <Link key={item.id} href={item.pathname}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
}
