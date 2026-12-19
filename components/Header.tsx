"use client";

import Image from "next/image";
import { Arrow } from "./Arrow";
import { useRef } from "react";

export function Header() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  function closeMenu() {
    if (menuRef.current) menuRef.current.open = false;
  }
  const navItems = [
    ["Services", "#capabilities"],
    ["Example workflow", "#example"],
    ["How we work", "#approach"],
    ["About us", "#company"],
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <a
          className="brand"
          href="#overview"
          aria-label="Integrated Operations Advisory home"
        >
          <Image src="/favicon.svg" width={39} height={39} alt="" />
          IOA <span>Integrated Operations<br />Advisory</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, href]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
          <a className="button" href="#contact">Get in touch <Arrow direction="up-right" /></a>
        </nav>
        <details
          className="mobile-nav"
          ref={menuRef}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeMenu();
              menuRef.current?.querySelector("summary")?.focus({ preventScroll: true });
            }
          }}
        >
          <summary>Menu</summary>
          <div onClick={closeMenu}>
            {navItems.map(([label, href]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
            <a href="#contact">Contact</a>
          </div>
        </details>
      </div>
    </header>
  );
}
