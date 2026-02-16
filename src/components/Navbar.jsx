

"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Search,
  User,
  ShoppingBag,
  ChevronDown,
} from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#fdf8f2] border-b border-[#e6dfd5]">
      <div className="max-w-7xl mx-auto px-6">

        {/* ===== DESKTOP NAVBAR ===== */}
        <div className="hidden lg:flex items-center justify-between h-20">

          {/* Left: Logo */}
          <Link
            href="/"
            className="text-3xl font-bold tracking-wide text-[#556b2f]"
          >
            Shree Snacks
          </Link>

          {/* Center: Menu */}
          <nav className="flex items-center gap-10 text-[15px] font-medium">
            <Link href="/" className="hover:text-[#556b2f]">
              Home
            </Link>

            <div className="flex items-center gap-1 cursor-pointer hover:text-[#556b2f]">
              <Link href="/contact">All Products</Link>
            </div>

      
            <Link href="/contact">Contact</Link>
            <Link href="/Bulk Order">Bulk order</Link>
       
          </nav>

          {/* Right: Icons */}
          <div className="flex items-center gap-6">
            <Search size={20} className="cursor-pointer" />
            <User size={20} className="cursor-pointer" />
            <div className="relative cursor-pointer">
              <ShoppingBag size={20} />
              <span className="absolute -top-2 -right-2 bg-[#556b2f] text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </div>
          </div>
        </div>

        {/* ===== MOBILE NAVBAR ===== */}
        <div className="flex lg:hidden items-center justify-between h-16">

          {/* Left: Hamburger */}
          <button onClick={() => setOpen(true)}>
            <Menu size={24} />
          </button>

          {/* Center: Logo */}
          <Link
            href="/"
            className="text-2xl font-bold tracking-wide text-[#556b2f]"
          >
            Shree Snacks
          </Link>

          {/* Right: Icons */}
          <div className="flex items-center gap-4">
            <Search size={18} />
            <User size={18} />
            <ShoppingBag size={18} />
          </div>
        </div>
      </div>

      {/* ===== MOBILE DRAWER ===== */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40">
          <div className="absolute left-0 top-0 h-full w-72 bg-white p-6">

            <button
              className="mb-6"
              onClick={() => setOpen(false)}
            >
              <X size={24} />
            </button>

            <nav className="flex flex-col gap-4 text-sm font-medium">
              <Link href="/" onClick={() => setOpen(false)}>Home</Link>
              <Link href="/products" onClick={() => setOpen(false)}>All Products</Link>
              <Link href="/blog" onClick={() => setOpen(false)}>Bulk Order</Link>
              <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
              <Link href="/track-order" onClick={() => setOpen(false)}>Track Order</Link>
            </nav>

          </div>
        </div>
      )}
    </header>
  );
}
