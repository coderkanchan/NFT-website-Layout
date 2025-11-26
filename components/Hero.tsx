import Link from "next/link";

export default function Hero() {
  return (
    <div id="hero-section" className="w-full relative xl:pb-80 lg:pb-20   overflow-hidden">

      <div className="w-full absolute bottom-0 z-20 left-0 right-0 h-[150px] bg-linear-to-b from-[#000A1A00] to-[#01143390]"></div>

      <div className="absolute inset-0 bg-cover bg-center xl:bg-position-[center_47%] scale-x-[-1]"
        style={{ backgroundImage: "url('/hero.jpg')" }}
      ></div>

      <div className="relative z-20 max-w-[1140px] mx-auto px-4 text-white">

        <h1 className="pt-[200px] md:pt-[250px] text-[40px] md:text-[70px] leading-tight">
          Vitae nunc,
          <br />
          <span className="font-bold">blandit a odio</span>
        </h1>

        <p className=" opacity-70 max-w-[500px] text-base md:text-xl font-medium pt-6 mb-10">
          Semper in egestas risus id tempus. Pellentesque dolor eros sollicitudin
          feugiat ut odio semper. Mattis fermentum eget ut vestibulum dolor diam
        </p>

        <Link href={'/GetStarted'} className="w-[180px] md:w-[225px] h-[55px] md:h-[69px] rounded-full bg-white text-[#001D49] font-medium text-[18px] md:text-[25px] transition-all duration-300  hover:-translate-y-2 hover:shadow-[#183e78] hover:shadow-2xl flex items-center justify-center group">
          <span className=" transition-transform duration-300 group-hover:scale-105">Get Started</span>
        </Link>
      </div>
    </div>
  );
}



