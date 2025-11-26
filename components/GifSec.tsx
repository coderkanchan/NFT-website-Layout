// import { RiInstagramFill } from "react-icons/ri";
// import { FaTwitter } from "react-icons/fa";
// import { FaDiscord } from "react-icons/fa";


// type iconItem = {
//   id: number;
//   icon: React.ReactNode;
//   href: string;
// }

// const icons: iconItem[] = [
//   { id: 1, icon: <RiInstagramFill size={34} />, href: "https://instagram.com" },
//   { id: 2, icon: <FaTwitter size={34} />, href: "https://twitter.com" },
//   { id: 3, icon: <FaDiscord size={34} />, href: "https://discord.com" },
// ];

// type PriceItem = {
//   id: number;
//   title: string;
//   value: string;
//   oldValue: string;
// };

// const priceData: PriceItem[] = [
//   {
//     id: 1,
//     title: "Minting",
//     value: "1,5 SOL",
//     oldValue: "2 SOL",
//   },
//   {
//     id: 2,
//     title: "Whitelist",
//     value: "0,88 SOL",
//     oldValue: "1 SOL",
//   },
// ];

// export default function GifSec() {
//   return (
//     <div className="flex items-center lg:flex-row flex-col gap-37">
//       <div className="relative z-10 max-w-[550px] min-h-[550px]">
//         <img src='/sec1.gif' alt="gif" />
//       </div>
//       <div className="mt-40">
//         <h1 className="font-semibold text-[50px] mb-8">Mint Your Bat</h1>

//         {priceData.map((item) => (
//           <div key={item.id} className="mb-6">
//             <h3 className="font-medium text-3xl">{item.title}: {item.value}</h3>
//             <p className="text-base font-normal opacity-50 line-through">Before {item.oldValue}</p>
//           </div>
//         ))}

//         <button className="w-[150px] h-11 bg-white rounded-full text-[#001D49] text-base font-medium my-3">Coming soon</button>

//         <div className="flex items-center gap-4 my-10">
//           {icons.map((icon) => (
//             <a key={icon.id} href={icon.href} target="_blank" rel="noopener noreferrer">{icon.icon}</a>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }



import { RiInstagramFill } from "react-icons/ri";
import { FaTwitter, FaDiscord } from "react-icons/fa";

type iconItem = {
  id: number;
  icon: React.ReactNode;
  href: string;
};

const icons: iconItem[] = [
  { id: 1, icon: <RiInstagramFill size={28} />, href: "https://instagram.com" },
  { id: 2, icon: <FaTwitter size={28} />, href: "https://twitter.com" },
  { id: 3, icon: <FaDiscord size={28} />, href: "https://discord.com" },
];

type PriceItem = {
  id: number;
  title: string;
  value: string;
  oldValue: string;
};

const priceData: PriceItem[] = [
  {
    id: 1,
    title: "Minting",
    value: "1,5 SOL",
    oldValue: "2 SOL",
  },
  {
    id: 2,
    title: "Whitelist",
    value: "0,88 SOL",
    oldValue: "1 SOL",
  },
];

export default function GifSec() {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24 px-4 md:px-8 lg:px-0">


      <div className="relative z-10 w-full lg:w-1/2 flex justify-center">
        <img src="/sec1.gif" alt="gif" className="w-full max-w-[400px] md:max-w-[480px] lg:max-w-[550px] rounded-xl" />
      </div>

      <div className="w-full lg:w-1/2 text-center lg:text-left mt-10 lg:mt-0">

        <h1 className="font-semibold text-3xl md:text-4xl lg:text-5xl mb-6">
          Mint Your Bat
        </h1>

        {priceData.map((item) => (
          <div key={item.id} className="mb-6">
            <h3 className="font-medium text-xl md:text-2xl lg:text-3xl">
              {item.title}: {item.value}
            </h3>
            <p className="text-sm md:text-base opacity-50 line-through">
              Before {item.oldValue}
            </p>
          </div>
        ))}

        <button className="w-[150px] h-10 md:h-11 bg-white rounded-full text-[#001D49] text-sm md:text-base font-medium my-4">
          Coming soon
        </button>

        <div className="flex justify-center lg:justify-start items-center gap-6 mt-6">
          {icons.map((icon) => (
            <a
              key={icon.id}
              href={icon.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:scale-110 transition-transform"
            >
              {icon.icon}
            </a>
          ))}
        </div>
      </div>


    </div>
  );
}
