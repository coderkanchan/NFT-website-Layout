"use client";
import { useState } from "react";
import { FaWallet } from "react-icons/fa";
import { BsFillLightningChargeFill } from "react-icons/bs";
import Image from "next/image";

export default function MintingPage() {
  const [count, setCount] = useState(1);
  const price = 0.05; 

  return (
    <div className=" bg-[#000A1A] text-white flex flex-col items-center px-6 py-20">

      <h1 className="text-5xl font-extrabold text-center tracking-wide">
        Mint Your NFT
      </h1>
      <p className="text-lg text-gray-300 mt-3 text-center max-w-xl">
        Get exclusive access to our limited NFT collection. Connect your wallet and mint instantly.
      </p>

      <div className="mt-12">

        <Image
          src="/minting.png"
          alt="Minting Illustration"
          width={450}
          height={450}
          className="w-72 h-72 bg-cover rounded-xl shadow-[0_0_30px_#00A3FF]"
        />
      </div>

      <div className="mt-6 text-gray-400 text-lg">
        <span className="font-semibold text-white">421</span> / 1000 Minted
      </div>

      <div className="bg-[#0F172A] border border-[#1E293B] p-7 rounded-2xl mt-10 w-full max-w-md shadow-xl">

        <div className="flex justify-between mb-4">
          <p className="text-gray-300">Price</p>
          <p className="font-semibold text-white">{price} ETH</p>
        </div>

        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-300">Quantity</p>

          <div className="flex items-center gap-4">
            <button
              onClick={() => count > 1 && setCount(count - 1)}
              className="w-10 h-10 rounded-lg bg-[#1E293B] hover:bg-[#334155] text-2xl"
            >
              −
            </button>

            <span className="text-xl font-bold">{count}</span>

            <button
              onClick={() => count < 10 && setCount(count + 1)}
              className="w-10 h-10 rounded-lg bg-[#1E293B] hover:bg-[#334155] text-2xl"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex justify-between border-t border-[#1E293B] pt-4 mb-6">
          <p className="text-gray-300">Total</p>
          <p className="text-xl font-bold">{(count * price).toFixed(2)} ETH</p>
        </div>

        <button className="w-full bg-linear-to-r from-purple-600 to-purple-800 text-white py-4 rounded-xl flex items-center justify-center gap-2 text-lg font-semibold hover:opacity-90">
          <FaWallet className="text-xl" />
          Connect Wallet
        </button>

        <button className="w-full mt-4 bg-linear-to-r from-blue-500 to-blue-700 text-white py-4 rounded-xl flex items-center justify-center gap-2 text-lg font-semibold hover:opacity-90">
          <BsFillLightningChargeFill className="text-xl" />
          Mint Now
        </button>

      </div>

      <div className="mt-16 max-w-3xl text-center">
        <h2 className="text-3xl font-bold mb-4">Why Mint Our NFT?</h2>
        <p className="text-gray-400">
          Gain access to exclusive content, community rewards, early airdrops, private events,
          and more. Each NFT is a unique collectible with real utility.
        </p>
      </div>
    </div>
  );
}
