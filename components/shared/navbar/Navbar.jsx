'use client'



import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@heroui/navbar";
import Link from "next/link";
import { useState } from "react";

const MyNavbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="p-4 w-10/12 mx-auto">
            <Navbar
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
    >
      <NavbarContent>
        <NavbarMenuToggle className="sm:hidden" />
        <NavbarBrand>Logo</NavbarBrand>
      </NavbarContent>

      <NavbarContent className="hidden md:flex">
   <NavbarMenuItem>
    <Link href="/features">Features</Link>
  </NavbarMenuItem>

  <NavbarMenuItem>
    <Link href="/pricing">Pricing</Link>
  </NavbarMenuItem>
      </NavbarContent>

      <NavbarMenu>
   <NavbarMenuItem>
    <Link href="/features">Features</Link>
  </NavbarMenuItem>

  <NavbarMenuItem>
    <Link href="/pricing">Pricing</Link>
  </NavbarMenuItem>
      </NavbarMenu>
    </Navbar>
    </div>
  );
};

export default MyNavbar;
