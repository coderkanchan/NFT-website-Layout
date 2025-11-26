"use client";

import { MdKeyboardArrowDown } from "react-icons/md";
import { useState } from "react";

type FAQItem = {
  id: number;
  question: string;
  answer: string;
};

const faqData: FAQItem[] = [
  {
    id: 1,
    question: "What’s the blockchain the buddybullies call home ?",
    answer:
      "Hac varius turpis sit pulvinar lorem magna velit sit. Dapibus mattis adipiscing ornare arcu vitae enim. Proin turpis enim egestas sed in accumsan, feugiat neque turpis.",
  },
  {
    id: 2,
    question: "What’s the blockchain the buddybullies call home ?",
    answer:
      "Hac varius turpis sit pulvinar lorem magna velit sit. Dapibus mattis adipiscing ornare arcu vitae enim. Proin turpis enim egestas sed in accumsan, feugiat neque turpis.",
  },
  {
    id: 3,
    question: "What’s the blockchain the buddybullies call home ?",
     answer:
      "Hac varius turpis sit pulvinar lorem magna velit sit. Dapibus mattis adipiscing ornare arcu vitae enim. Proin turpis enim egestas sed in accumsan, feugiat neque turpis.",
  },
  {
    id: 4,
    question: "What’s the blockchain the buddybullies call home ?",
     answer:
      "Hac varius turpis sit pulvinar lorem magna velit sit. Dapibus mattis adipiscing ornare arcu vitae enim. Proin turpis enim egestas sed in accumsan, feugiat neque turpis.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenIndex(openIndex === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-10 text-white">

      <h2 className="text-center text-3xl md:text-5xl font-semibold mb-10">
        FAQs
      </h2>

      <div className="space-y-6">
        {faqData.map((item) => {
          const isOpen = openIndex === item.id;

          return (
            <div key={item.id} className="space-y-3">
              <div onClick={() => toggleFAQ(item.id)}
                className=" bg-linear-to-br from-[#0A1A33] to-[#071526] rounded-full px-6 py-4 md:px-8 md:py-6  cursor-pointer transition-all border border-[#0f2a47] hover:border-[#1f4f7a]  flex justify-between items-center ">
                <h3 className=" text-base md:text-xl font-medium">
                  {item.question}
                </h3>

                <span
                  className={`text-2xl md:text-3xl transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}>
                  <MdKeyboardArrowDown />
                </span>
              </div>

              <div className={` overflow-hidden transition-all duration-500 ease-in-out 
                  ${isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"} `} >
                <p className="text-sm md:text-base opacity-70 leading-relaxed px-4 md:px-6">
                  {item.answer}
                </p>
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
