"use client";

import { useEffect, useRef, useState } from "react";
import business from "@/config/business.json";
import { navLinks } from "@/config/navigation";
import { getInquiryMessage } from "@/lib/order";
import { stagger } from "@/lib/motion";
import { ContactAction } from "@/components/ui/contact-action";
import { LogoMark, WhatsAppIcon } from "@/components/ui/icons";

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const regions = document.querySelectorAll("[data-page-region]");
    regions.forEach((region) => {
      if (open) region.setAttribute("inert", "");
      else region.removeAttribute("inert");
    });
    document.body.style.overflow = open ? "hidden" : "";

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function closeOnWide() {
      if (window.innerWidth >= 960) setOpen(false);
    }
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("resize", closeOnWide);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("resize", closeOnWide);
      regions.forEach((region) => region.removeAttribute("inert"));
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="site-header" data-open={open}>
      {business.demo && (
        <p className="demo-notice">
          <span>Demo Inxora Katalog Produk Free</span>
          <span className="demo-detail">
            Nama toko, produk, harga, ulasan, dan tautan marketplace adalah
            contoh.
          </span>
        </p>
      )}
      <div className="header-bar">
        <div className="container header-inner">
          <a
            className="brand"
            href="#beranda"
            aria-label={`${business.name}, kembali ke awal halaman`}
            onClick={() => setOpen(false)}
          >
            <LogoMark />
            <span>{business.wordmark}</span>
          </a>
          <nav
            id="primary-nav"
            className="primary-nav"
            aria-label="Navigasi utama"
            data-open={open}
          >
            <ul>
              {navLinks.map((link, index) => (
                <li key={link.href} style={stagger(index)}>
                  <a href={link.href} onClick={() => setOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="header-actions">
            <ContactAction
              className="button button-gold button-sm header-cta"
              message={getInquiryMessage(business.name)}
              label="Tanya lewat WhatsApp"
            >
              <WhatsAppIcon />
              <span className="cta-label">Tanya via WhatsApp</span>
            </ContactAction>
            <button
              ref={toggle}
              className="nav-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="primary-nav"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="visually-hidden">
                {open ? "Tutup navigasi" : "Buka navigasi"}
              </span>
              <span className="menu-lines" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>
        <span className="scroll-progress" aria-hidden="true" />
      </div>
    </header>
  );
}
