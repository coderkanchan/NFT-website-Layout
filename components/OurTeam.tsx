import Designer from "@/public/Designer.png";
import Artist from "@/public/Artist.png";
import Developer from "@/public/Developer.png";
import Image, { StaticImageData } from "next/image";

type CardsItem = {
  id: number;
  img: StaticImageData;
  title: string;
  desc: string;
};

const cards: CardsItem[] = [
  { id: 1, img: Designer, title: "Prime Bullister", desc: "Product Designer" },
  { id: 2, img: Artist, title: "Solvador Bulli", desc: "Artist" },
  { id: 3, img: Developer, title: "Meta Bully", desc: "Developer" },
];

export default function OurTeam() {
  return (
    <div className="w-full bg-[#000A1A] py-20">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-center text-3xl md:text-5xl font-semibold mb-12">
          Our Team
        </h1>

        <div
          className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 place-items-center ">
          {cards.map((card) => (
            <div key={card.id} className="text-center w-full max-w-xs">
              <div className="transition-transform duration-300 hover:scale-105">
                <Image  src={card.img} alt={card.title} className="w-full h-auto object-contain"/>
              </div>

              <h1 className="font-semibold text-2xl md:text-3xl pt-6 pb-2">
                {card.title}
              </h1>

              <span className="text-base md:text-lg opacity-70">{card.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
