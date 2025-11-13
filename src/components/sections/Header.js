"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import DropdownMenu from "../common/DropDownMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const divRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (divRef.current && !divRef.current.contains(event.target)) {
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (menuOpen || mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen, mobileOpen]);

  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-8xl mx-auto flex items-center justify-between px-4 py-4 md:px-6 md:py-10">
        <Link href="/" className="flex items-center space-x-2">
          <img src="/images/logo.svg" alt="Logo" className="h-8 w-auto" />
        </Link>

        <nav className="hidden md:flex space-x-8">
          <Link
            href="/about"
            className="text-black hover:text-primary cursor-pointer"
          >
            Formar una empresa
          </Link>
          <button
            className="flex items-center text-black hover:text-primary cursor-pointer"
            onClick={() => {
              if (menuOpen === "services") setMenuOpen(null);
              else setMenuOpen("services");
            }}
          >
            <span>Servicios</span>
            <svg
              className={`ml-2 inline w-4 h-4 transform transition-transform ${
                menuOpen === "services" ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <button
            className="flex items-center text-black hover:text-primary cursor-pointer"
            onClick={() => {
              if (menuOpen === "resources") setMenuOpen(null);
              else setMenuOpen("resources");
            }}
          >
            <span>Recursos</span>
            <svg
              className={`ml-2 inline w-4 h-4 transform transition-transform ${
                menuOpen === "resources" ? "rotate-180" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
          <Link
            href="/services"
            className="text-black hover:text-primary cursor-pointer"
          >
            ¿Porque EmpowerMe?
          </Link>
          <Link
            href="/contact"
            className="text-black hover:text-primary cursor-pointer"
          >
            Contacto
          </Link>
          <a
            href={`${process.env.NEXT_PUBLIC_APP_URL}/login`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-black hover:text-primary cursor-pointer"
          >
            Login
          </a>
        </nav>

        <button
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 border border-gray-300 rounded-lg"
          onClick={() => {
            const next = !mobileOpen;
            setMobileOpen(next);
            if (!next) setMenuOpen(null);
          }}
        >
          <span
            className={`w-5 h-0.5 bg-black transition-transform ${
              mobileOpen ? "translate-y-1.5 rotate-45" : ""
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-black my-1 transition-opacity ${
              mobileOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`w-5 h-0.5 bg-black transition-transform ${
              mobileOpen ? "-translate-y-1.5 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <nav className="md:hidden bg-white border-t border-gray-100 shadow-md">
          <div className="flex flex-col px-4 py-4 space-y-4">
            <Link
              href="/about"
              className="text-black hover:text-primary cursor-pointer"
              onClick={() => setMobileOpen(false)}
            >
              Formar una empresa
            </Link>
            <button
              className="flex items-center justify-between text-black hover:text-primary cursor-pointer"
              onClick={() => {
                if (menuOpen === "services") setMenuOpen(null);
                else setMenuOpen("services");
              }}
            >
              <span>Servicios</span>
              <svg
                className={`ml-2 w-4 h-4 transform transition-transform ${
                  menuOpen === "services" ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <button
              className="flex items-center justify-between text-black hover:text-primary cursor-pointer"
              onClick={() => {
                if (menuOpen === "resources") setMenuOpen(null);
                else setMenuOpen("resources");
              }}
            >
              <span>Recursos</span>
              <svg
                className={`ml-2 w-4 h-4 transform transition-transform ${
                  menuOpen === "resources" ? "rotate-180" : ""
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            <Link
              href="/services"
              className="text-black hover:text-primary cursor-pointer"
              onClick={() => setMobileOpen(false)}
            >
              ¿Porque EmpowerMe?
            </Link>
            <Link
              href="/contact"
              className="text-black hover:text-primary cursor-pointer"
              onClick={() => setMobileOpen(false)}
            >
              Contacto
            </Link>
            <a
              href={`${process.env.NEXT_PUBLIC_APP_URL}/login`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-black hover:text-primary cursor-pointer"
              onClick={() => setMobileOpen(false)}
            >
              Login
            </a>
          </div>
        </nav>
      )}

      {menuOpen && (
        <DropdownMenu
          ref={divRef}
          menu={menuOpen}
          onClose={() => setMenuOpen(null)}
        />
      )}
    </header>
  );
}
