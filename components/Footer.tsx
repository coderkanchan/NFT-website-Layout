'use client'
import { RiInstagramFill } from "react-icons/ri";
import { FaTwitter, FaDiscord } from "react-icons/fa";
import { IconType } from "react-icons";
import Link from "next/link";
import { useNav } from "@/context/NavContext";

type iconType = {
  title: string;
  id: number;
  items: {
    id: number;
    label?: string;
    icon?: IconType;
    href: string;
  }[];
};

const footerLinks: iconType[] = [
  {
    title: "Resources",
    id: 1,
    items: [
      { id: 1, label: "Roadmap", href: "/RoadMap" },
      { id: 2, label: "FAQs", href: "/Faq" },
      { id: 3, label: "Mint your Bully", href: "/MintyourBully" },
    ],
  },
  {
    title: "Community",
    id: 2,
    items: [
      { id: 1, icon: RiInstagramFill, href: "https://instagram.com" },
      { id: 2, icon: FaTwitter, href: "https://twitter.com" },
      { id: 3, icon: FaDiscord, href: "https://discord.com" },
    ],
  },
];

export default function Footer() {
  const { setIsOpen } = useNav();

  return (
    <div
      className="bg-bottom bg-contain bg-no-repeat bg-[#000A1A] relative"
      style={{ backgroundImage: 'url("/Footer.png")' }}
    >

      <h1 className="font-semibold text-4xl md:text-5xl text-center absolute left-0 right-0 top-0 lg:top-40 mx-auto ">
        JOIN US
      </h1>

      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between gap-30 md:gap-20 pt-10 lg:pt-62 pb-20">

        <div className="md:w-1/2">
          <h2 className="text-2xl md:text-3xl font-medium">LOGO</h2>

          <p className="opacity-60 max-w-md text-sm md:text-base font-medium py-5 leading-loose">
            Aenean arcu sed rhoncus sapien euismod cursus morbi lacus,
            blandit. Placerat tortor duis fames cras pellentesque dui adipiscing
            neque gravida. Sociis neque consectetur id quis pharetra.
          </p>

          <span className="text-sm md:text-base font-medium">
            Email@gmail.com
          </span>
        </div>

        <div className="grid grid-cols-2 gap-12 md:gap-20">
          {footerLinks.map((links) => (
            <div key={links.id}>
              <h3 className="font-semibold mb-3 text-base md:text-lg">
                {links.title}
              </h3>

              {links.title === "Community" ? (
                <ul className="flex gap-4">
                  {links.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:opacity-70 transition"
                        >
                          {Icon && <Icon size={22} />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <ul className="space-y-2">
                  {links.items.map((item) => (
                    <li
                      key={item.id}
                      className="text-sm md:text-base hover:opacity-70 transition"
                    >
                      <Link href={item.href} onClick={() => setIsOpen(false)}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}
