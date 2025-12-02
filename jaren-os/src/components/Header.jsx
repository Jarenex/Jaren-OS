import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import { FaFacebookF, FaGithub, FaInstagram, FaTiktok } from "react-icons/fa";

const navMenu = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
   { href: "/fcfs", label: "FCFS" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinkClass = (path) =>
    `px-4 py-2 text-sm rounded-full font-medium tracking-wide transition-all duration-300 ${
      location.pathname === path
        ? "bg-[var(--primary-color)] text-[var(--primary-foreground)] shadow-[0_8px_20px_rgba(255,20,147,0.35)]"
        : "text-[var(--text-muted)] hover:text-[var(--text-color)] hover:bg-white/5"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 backdrop-blur-xl ${
        scrolled
          ? "bg-[rgba(5,0,7,0.92)] border-[var(--border-color)] shadow-[0_15px_40px_rgba(0,0,0,0.45)]"
          : "bg-[rgba(5,0,7,0.7)] border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-2xl border border-[var(--border-color)] bg-[rgba(255,255,255,0.03)] px-4 py-2 transition hover:bg-[rgba(255,255,255,0.06)]"
          >
            <span className="h-10 w-10 rounded-xl bg-[var(--primary-color)] text-[var(--primary-foreground)] font-black flex items-center justify-center tracking-[0.3em]">
              J
            </span>
            <div className="text-left leading-tight">
              <p className="text-xs uppercase tracking-[0.5em] text-[var(--text-subtle)]">studio</p>
              <p className="text-sm font-semibold">Jaren Acedo</p>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-4 text-xs uppercase tracking-[0.4em] text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-color)] animate-pulse" />
              currently crafting
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--primary-color)]" />
              remote friendly
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Button
              onClick={() => setSheetOpen(true)}
              className="hidden md:inline-flex rounded-full px-6 text-sm font-semibold bg-[var(--primary-color)] text-[var(--primary-foreground)] shadow-[0_12px_35px_rgba(255,20,147,0.35)] hover:bg-[var(--primary-soft)]"
            >
              Hire Me
            </Button>
            <Button
              onClick={() => setSheetOpen(true)}
              variant="outline"
              size="sm"
              className="md:hidden rounded-full border-[var(--border-color)] text-[var(--text-color)] bg-[rgba(255,255,255,0.04)]"
            >
              Contact
            </Button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[var(--text-color)] p-2 rounded-full bg-[rgba(255,255,255,0.04)] border border-[var(--border-color)] md:hidden"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-3 py-1">
              <MdLocationOn size={14} />
              Cebu, PH
            </span>
            <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-3 py-1">
              <MdEmail size={14} />
              jarenleivitales@gmail.com
            </span>
          </div>
          <nav className="flex-1">
            <div className="flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[rgba(255,255,255,0.03)] px-4 py-2 overflow-x-auto">
              {navMenu.map((link) => (
                <Link key={link.href} to={link.href} className={navLinkClass(link.href)}>
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <div className="h-[2px] w-full bg-[rgba(255,255,255,0.1)] rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-gradient-to-r from-[var(--primary-color)] via-[var(--accent-color)] to-transparent animate-pulse" />
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-[var(--border-color)] bg-[rgba(5,0,7,0.95)] backdrop-blur px-6 py-5 space-y-3">
          {navMenu.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`block rounded-2xl border px-4 py-3 text-center text-sm ${navLinkClass(
                link.href
              )} !border-[var(--border-color)]`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent side="right" className="bg-[rgba(5,0,7,0.95)] text-[var(--text-color)] backdrop-blur-xl">
          <SheetHeader>
            <SheetTitle
              className="text-2xl px-4 mt-10 text-[var(--text-color)]"
              style={{ fontFamily: "satoshi-bold" }}
            >
              Contact Me Now
            </SheetTitle>
          </SheetHeader>

          <div className="px-8 space-y-5 pt-6" style={{ fontFamily: "satoshi-medium" }}>
            <div className="flex items-center gap-3 text-[var(--text-muted)]">
              <MdEmail className="text-[var(--primary-color)]" size={20} />
              <span>jarenleivitales@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-[var(--text-muted)]">
              <MdPhone className="text-[var(--primary-color)]" size={20} />
              <span>+63 917 115 1002</span>
            </div>
            <div className="flex items-center gap-3 text-[var(--text-muted)]">
              <MdLocationOn className="text-[var(--primary-color)]" size={20} />
              <span>Alegria Palms 1, Alegria, Cordova, Cebu</span>
            </div>

            <div className="pt-6 border-t border-[var(--border-color)]">
              <h4 className="mb-4 text-lg text-[var(--text-color)]" style={{ fontFamily: "satoshi-bold" }}>
                Social Media
              </h4>
              <div className="flex gap-4">
                {[
                  {
                    icon: <FaFacebookF className="text-[var(--text-color)]" size={18} />,
                    href: "https://www.facebook.com/Jajarhainie",
                  },
                  {
                    icon: <FaGithub className="text-[var(--text-color)]" size={18} />,
                    href: "https://github.com/dashboard",
                  },
                  {
                    icon: <FaInstagram className="text-[var(--text-color)]" size={18} />,
                    href: "https://www.instagram.com/jarenex04/",
                  },
                  {
                    icon: <FaTiktok className="text-[var(--text-color)]" size={18} />,
                    href: "https://www.tiktok.com/@jarenlei22",
                  },
                ].map((item, idx) => (
                  <a
                    key={idx}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-[rgba(255,255,255,0.05)] border border-[var(--border-color)] hover:bg-[rgba(255,255,255,0.08)] transition-all"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
};

export default Header;
