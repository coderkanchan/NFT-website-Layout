import React from 'react';

type RoadmapItemData = {
  quarter: string;
  description: string;
};

const roadmapData: RoadmapItemData[] = [
  {
    quarter: "Q-4, 2021",
    description:
      "Blandit sed penatibus et tortor fermentum velit donec. Id eleifend volutpat dolor netus auctor at. Volutpat sed auctor non in commodo, felis viverra risus tristique.",
  },
  {
    quarter: "Q-1, 2022",
    description:
      "Blandit sed penatibus et tortor fermentum velit donec. Id eleifend volutpat dolor netus auctor at. Volutpat sed auctor non in commodo, felis viverra risus tristique.",
  },
  {
    quarter: "Q-2, 2022",
    description:
      "Blandit sed penatibus et tortor fermentum velit donec. Id eleifend volutpat dolor netus auctor at. Volutpat sed auctor non in commodo, felis viverra risus tristique.",
  },
];

const Roadmap: React.FC = () => {
  const dotColor = "bg-[#009DFF]";
  const ringColor = "ring-[#009DFF30]";

  const LINE_DASH_LENGTH = "12px";
  const LINE_GAP_LENGTH = "6px";
  const LINE_DASH_PATTERN_SIZE = "18px";
  const LINE_RGBA = "white";

  const DOT_OFFSET_PX = 24;
  const DOT_OFFSET_TOP = "top-[24px]";

  return (
    <div className={`text-white font-sans`}>
      <h1 className="text-4xl sm:text-[50px] font-semibold text-center mb-16 tracking-wide text-white">
        Roadmap
      </h1>

      <div className="max-w-4xl mx-auto relative px-4 md:px-0">

        {/* Vertical Line — hidden on mobile, visible from md and above */}
        <div
          className={`absolute left-3 md:left-1/2 w-0.5 transform md:-translate-x-1/2 hidden md:block`}
          style={{
            top: `${DOT_OFFSET_PX}px`,
            height: `calc(85% - ${DOT_OFFSET_PX * 2}px)`,
            backgroundImage: `repeating-linear-gradient(to bottom, ${LINE_RGBA}, ${LINE_RGBA} ${LINE_DASH_LENGTH}, transparent ${LINE_DASH_LENGTH}, transparent ${LINE_DASH_PATTERN_SIZE})`,
            backgroundSize: `2px ${LINE_DASH_PATTERN_SIZE}`,
          }}
        ></div>

        {/* Timeline Items */}
        <div className="relative">
          {roadmapData.map((item, index) => {
            const isRight = index % 2 === 0;
            const isLast = index === roadmapData.length - 1;

            const containerMargin = !isLast ? "mb-12" : "";
            const cardPadding = isLast ? "px-4 pt-4 pb-0" : "p-4";

            return (
              <div key={index} className={`relative ${containerMargin}`}>
                <div
                  className={`flex ${
                    isRight ? "md:justify-end" : "md:justify-start"
                  }`}
                >
                  <div
                    className={`w-full md:w-1/2 transition duration-300 
                      ${cardPadding}
                      ${isRight ? "md:pl-16" : "md:pr-16"} 
                      ml-8 md:ml-0 text-left 
                      ${isRight ? "md:text-left" : "md:text-right"}`}
                  >
                    <h3 className="text-3xl font-semibold text-white mb-4 -mt-1">
                      {item.quarter}
                    </h3>

                    <p className="opacity-70 text-base leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Dot — hidden on mobile, visible from md upward */}
                <div
                  className={`absolute ${DOT_OFFSET_TOP} left-3 w-7 h-7 border-2 border-white rounded-full ${dotColor} ring-7 ${ringColor} z-10 
                    transform -translate-x-1/2 
                    md:left-1/2 md:transform md:-translate-x-1/2
                    hidden md:block`}
                ></div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
