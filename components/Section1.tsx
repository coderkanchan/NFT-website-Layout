import GifSec from "./GifSec";
import CardSec from "./CardSec";
import RoadMap from "./Roadmap";
import Faq from "./Faqs"

export default function Section1() {
  return (
    <div className="w-full py-10  relative overflow-x-hidden bg-[#000A1A] ">

      <div className="absolute left-60 top-60 bg-[#009DFF] blur-[200px] rounded-full w-[400px] h-[400px]"></div>

      <div className="absolute -right-50 top-130 bg-[#009DFF] blur-[250px] rounded-full w-[350px] h-[350px]"></div>

      <div className="absolute -left-50 bottom-300 bg-[#009DFF] blur-[220px] rounded-full w-[350px] h-[350px]"></div>

      <div className="absolute -right-50 bottom-140 bg-[#009DFF] blur-[220px] rounded-full w-[350px] h-[350px]"></div>

      <div className="w-full absolute top-0 z-20 left-0 right-0 h-[100px] bg-[#000A1A90] blur-[100px] "></div>

      <div className="w-full max-w-[1140px] mx-auto px-3 flex gap-30 flex-col">

        <GifSec />
        <CardSec />
        <RoadMap />

        <h1 className="max-w-[700px] text-center mx-auto font-medium text-3xl">And this just the begining , the team is working on more suprises for our community. Buddybullies  stronger together !!</h1>

        <Faq />

      </div>
    </div>
  )
}