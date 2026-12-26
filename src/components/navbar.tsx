"use client";

import Link from "next/link";
import { useState } from "react";
import { logout } from "@/lib/auth";

/** Temporary menu; the items of the legacy menu follow in SAN-123. */
const items = [
  { href: "/", label: "Home" },
  { href: "/games", label: "Games" },
  { href: "/consoles", label: "Consoles" },
];

const linkClass =
  "block px-[15px] py-2.5 text-white hover:bg-petrol focus:bg-petrol focus:outline-none md:py-[15px]";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      aria-label="Hoofdmenu"
      className="fixed inset-x-0 top-0 z-50 min-h-[51px] border-b border-white bg-petrol-dark md:flex md:justify-between"
    >
      <div className="flex justify-end md:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="menu"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
          className="my-2 mr-[15px] cursor-pointer rounded-[4px] border border-white px-2.5 py-[9px] hover:bg-petrol"
        >
          {[0, 1, 2].map((bar) => (
            <span key={bar} className="mt-1 block h-0.5 w-[22px] rounded-[1px] bg-white first:mt-0" />
          ))}
        </button>
      </div>
      <div
        id="menu"
        className={`${open ? "block" : "hidden"} border-t border-white py-[7.5px] md:flex md:grow md:justify-between md:border-0 md:py-0 md:pl-[15px]`}
      >
        <ul className="md:flex">
          {items.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={linkClass} onClick={() => setOpen(false)}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <form action={logout}>
          <button type="submit" aria-label="Uitloggen" title="Uitloggen" className={`${linkClass} w-full cursor-pointer`}>
            <SignOutIcon />
          </button>
        </form>
      </div>
    </nav>
  );
}

/** "sign-out" from Font Awesome 4, the icon font of the legacy site (SIL OFL 1.1). */
function SignOutIcon() {
  return (
    <svg viewBox="0 0 1664 1792" fill="currentColor" aria-hidden="true" className="my-[3px] h-3.5 w-[13px]">
      <path
        transform="matrix(1 0 0 -1 0 1536)"
        d="M640 96q0 -4 1 -20t0.5 -26.5t-3 -23.5t-10 -19.5t-20.5 -6.5h-320q-119 0 -203.5 84.5t-84.5 203.5v704q0 119 84.5 203.5t203.5 84.5h320q13 0 22.5 -9.5t9.5 -22.5q0 -4 1 -20t0.5 -26.5t-3 -23.5t-10 -19.5t-20.5 -6.5h-320q-66 0 -113 -47t-47 -113v-704 q0 -66 47 -113t113 -47h288h11h13t11.5 -1t11.5 -3t8 -5.5t7 -9t2 -13.5zM1568 640q0 -26 -19 -45l-544 -544q-19 -19 -45 -19t-45 19t-19 45v288h-448q-26 0 -45 19t-19 45v384q0 26 19 45t45 19h448v288q0 26 19 45t45 19t45 -19l544 -544q19 -19 19 -45z"
      />
    </svg>
  );
}
