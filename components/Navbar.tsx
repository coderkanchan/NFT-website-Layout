"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CgMenu } from "react-icons/cg";
import { RxCross2 } from "react-icons/rx";
import { usePathname } from "next/navigation";
import { useNav } from "@/context/NavContext";

type NavItem = {
  id: number;
  name: string;
  href: string;
};

const navlinks: NavItem[] = [
  { id: 1, name: "Minting", href: "/Minting" },
  { id: 2, name: "Road Map", href: "/RoadMap" },
  { id: 3, name: "Faq", href: "/Faq" },
  { id: 4, name: "Team", href: "/Team" },
  { id: 5, name: "Join Us", href: "/JoinUs" },
];

export default function Navbar() {

  const { isOpen, toggleMenu, closeMenu } = useNav();
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto"; // no return
    };
  }, [isOpen]);


  useEffect(() => {
    if(pathname !== '/'){
      setIsScrolled(true)
      return;
    }
    const hero = document.querySelector("#hero-section");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsScrolled(!entry.isIntersecting);
    });

    observer.observe(hero);
    return () => observer.unobserve(hero);
  }, [pathname]);


  return (
    <>
      {/*  OVERLAY MUST BE OUTSIDE NAVBAR + HIGH Z-INDEX */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-49 lg:hidden"></div>
      )}

      <div className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-[#000A1A50] backdrop-blur-lg" : "bg-transparent"}`}>

        <div className="max-w-[1140px] mx-auto px-3 py-5 flex justify-between relative">
          <Link href="/" className="font-semibold text-[21px] hover:opacity-90">
            Logo
          </Link>

         
          <div className="w-full max-w-[634px] hidden lg:flex items-center justify-between">
            {navlinks.map((links) => (
              <Link key={links.id} href={links.href}
                className={`text-lg ${pathname === links.href ? "underline decoration-1.5 underline-offset-9 font-semibold" : "font-medium hover:opacity-80"}`}>
                {links.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden relative z-70 flex items-center">

            <button className="relative flex items-center justify-end" onClick={toggleMenu}>

              <CgMenu className={`absolute w-10 h-10 transition-all duration-700 ${isOpen ? "opacity-0 scale-0 rotate-90" : "opacity-100 scale-100 rotate-0"}`} />

              <RxCross2 className={`absolute w-10 h-10 transition-all duration-700 ${isOpen ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-0 rotate-90"}`} />

            </button>

          </div>

         
          <div
            className={`lg:hidden flex flex-col items-center justify-center absolute space-y-12 py-20 right-0 top-0 bg-[#031227] w-1/2 h-[600px] md:h-[900px] transition-all duration-700 z-60 ${isOpen ? "translate-x-0" : "translate-x-[500px]"} `} >

            {navlinks.map((links) => (
              <Link key={links.id} href={links.href} onClick={closeMenu}
                className={`text-lg ${pathname === links.href ? "underline decoration-1.5 underline-offset-9 font-semibold" : "font-medium hover:opacity-80"}`} >
                {links.name}
              </Link>
            ))}

          </div>
        </div>
      </div>
    </>
  );
}
