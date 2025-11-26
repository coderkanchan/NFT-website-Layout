import img1 from '@/public/card1.png';
import img2 from '@/public/card2.png';
import img3 from '@/public/card3.png';
import img4 from '@/public/card4.png';
import img5 from '@/public/card5.png';
import img6 from '@/public/card6.png';
import Image, { StaticImageData } from 'next/image';

type cardItem = {
  id: number;
  img: StaticImageData;
  title: string;
  desc: string;
};

const cardData: cardItem[] = [
  {
    id: 1,
    img: img1,
    title: "ART COLLECTION",
    desc: "Complete the art collection in full with +70 unique traits, and publish our rarity chart on our webpage.",
  },
  {
    id: 2,
    img: img2,
    title: "SPECIAL BULLIES",
    desc: `20 Buddybullies {out of 10k} will have a very special and personalized resemblance of famous people who are into NFTs {these will be available after minting}.`,
  },
  {
    id: 3,
    img: img3,
    title: "BREEDING",
    desc: `Our BuddyBullies will not come alone, as we will announce the breeding function after minting and you will be able to get a PuppyBully {for free}.`,
  },
  {
    id: 4,
    img: img4,
    title: "DIGITAL MARKETS",
    desc: "Communicate with all digital markets in the Solana NFT world for getting our collection successfully listed.",
  },
  {
    id: 5,
    img: img5,
    title: "MERCH",
    desc: "The team is working on future merch that will be available for the community members directly on our webpage.",
  },
  {
    id: 6,
    img: img6,
    title: "CHARITY",
    desc: "We will be giving 30% of the royalties to charity permanently, and keep spending on marketing, promotions and partnerships. 50% of the royalties will go back to the community as rewards.",
  },
];

export default function CardSec() {
  return (
    <div className="grid xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 grid-cols-1 gap-6 md:gap-8">
      {cardData.map((cards) => (
        <div
          key={cards.id}
          className="bg-[#031227] rounded-xl py-10 px-8 mt-4 z-10 
          hover:scale-[1.03] hover:shadow-lg transition-all duration-300"
        >
          <Image
            src={cards.img}
            alt="Image"
            className="w-[117px] h-auto mx-auto md:mx-0"
          />

          <h2 className="text-2xl md:text-3xl font-semibold pt-10 pb-6 leading-snug">
            {cards.title}
          </h2>

          <p className="text-base font-normal opacity-70 leading-relaxed">
            {cards.desc}
          </p>
        </div>
      ))}
    </div>
  );
}
