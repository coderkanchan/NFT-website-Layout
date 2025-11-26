"use client";
import React, { useState } from "react";
import { FaWallet } from "react-icons/fa";
import { BsFillLightningChargeFill } from "react-icons/bs";
import { TbRefresh } from "react-icons/tb";



type Trait = {
  name: string;
  value: string;
  rarity?: string
};

const previewTraits: Trait[] = [
  { name: "Fur", value: "Midnight Blue", rarity: "Rare" },
  { name: "Eyes", value: "Laser Amber", rarity: "Epic" },
  { name: "Hat", value: "Brawler Cap", rarity: "Common" },
  { name: "Accessory", value: "Diamond Chain", rarity: "Legendary" },
];

type Faqs = {
  id: number;
  question: string;
  answer: string
};

const faq: Faqs[] = [
  { id: 1, question: "How do I mint?", answer: "Connect your wallet, select quantity and click mint. Confirm the transaction in your wallet." },
  { id: 2, question: "What chain?", answer: "We support Ethereum mainnet (or Polygon) — test on a testnet before real mint." },
  { id: 3, question: "Can I mint more than limit?", answer: "No — the per-wallet limit prevents bots and hoarding." },
];

type Utilities = {
  id: number;
  title: string;
  desc: string;
};

const Utilitie: Utilities[] = [
  { id: 1, title: "Exclusive Drops", desc: "Early access to future limited drops and collabs." },
  { id: 2, title: "Community Access", desc: "Private Discord channels, events and AMAs." },
  { id: 3, title: "Staking & Rewards", desc: "Earn governance tokens and airdrops by staking your Bully." }
];



export default function MintBullyPage() {

  const [qty, setQty] = useState<number>(1);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [txStatus, setTxStatus] = useState<string>("");
  const pricePer = 0.08;
  const maxPerWallet = 3;
  const totalSupply = 888;
  const minted = 421;

  const handleConnect = async () => {
    setConnected(true);
  };

  const handleMint = async () => {
    if (!connected) {
      setTxStatus("Please connect your wallet first.");
      return;
    }
    if (qty < 1 || qty > maxPerWallet) {
      setTxStatus(`You can mint 1 to ${maxPerWallet} per wallet.`);
      return;
    }

    setLoading(true);
    setTxStatus("Waiting for wallet confirmation...");

    try {
      await new Promise((r) => setTimeout(r, 1800));
      setTxStatus("Transaction sent — minting in progress...");
      await new Promise((r) => setTimeout(r, 2000));
      setTxStatus("🎉 Mint successful! View on explorer.");
    } catch (err) {
      setTxStatus("Transaction failed or rejected.");
    } finally {
      setLoading(false);
    }
  };

  const resetPreview = () => {
    setTxStatus("");
  };

  return (
    <div className="min-h-screen bg-[#030418] text-white px-6 pt-30">
      <div className="max-w-[1100px] mx-auto space-y-12">

        <div className="grid md:grid-cols-2 gap-8 items-center">

          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Mint Your <span className="text-purple-400">Bully</span>
            </h1>
            <p className="mt-4 text-gray-300 max-w-xl">
              Own a unique Bully from our exclusive collection — special traits, on-chain rarity,
              community perks and future utilities. Connect your wallet to mint.
            </p>

            <div className="flex gap-4 mt-6">
              <div className="bg-[#071028] border border-purple-700/30 p-4 rounded-lg">
                <p className="text-xs text-gray-400">PRICE</p>
                <p className="font-semibold">{pricePer} ETH</p>
              </div>
              <div className="bg-[#071028] border border-purple-700/30 p-4 rounded-lg">
                <p className="text-xs text-gray-400">SUPPLY</p>
                <p className="font-semibold">{minted} / {totalSupply}</p>
              </div>
              <div className="bg-[#071028] border border-purple-700/30 p-4 rounded-lg">
                <p className="text-xs text-gray-400">LIMIT</p>
                <p className="font-semibold">{maxPerWallet} / wallet</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-linear-to-br from-[#071022] to-[#041024] border border-[#17203a] p-6 shadow-xl">

            <div className="w-full flex justify-center">
              <img
                src="/illustration.png"
                alt="Bully preview"
                className="w-64 h-64 object-cover rounded-xl shadow-[0_20px_60px_rgba(99,102,241,0.12)] border border-[#23324a]"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              {previewTraits.map((t) => (
                <div key={t.name} className="bg-[#021227] border border-[#12233a] p-2 rounded">
                  <p className="text-xs text-gray-400">{t.name}</p>
                  <p className="text-sm font-medium">{t.value} <span className="text-xs ml-2 text-yellow-300">● {t.rarity}</span></p>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-3">

              <div className="flex items-center justify-between">

                <label className="text-sm text-gray-300">Quantity</label>

                <div className="flex items-center gap-3">

                  <button className="w-9 h-9 rounded-md bg-[#0b1220] flex items-center justify-center hover:bg-[#13203a]"
                    onClick={() => setQty((q) => Math.max(1, q - 1))} >
                    −
                  </button>
                  <div className="w-12 text-center font-bold">{qty}</div>
                  <button
                    onClick={() => setQty((q) => Math.min(maxPerWallet, q + 1))}
                    className="w-9 h-9 rounded-md bg-[#0b1220] flex items-center justify-center hover:bg-[#13203a]">
                    +
                  </button>

                </div>

              </div>

              <div className="flex items-center justify-between text-gray-300">
                <div>Total</div>
                <div className="font-semibold">{(qty * pricePer).toFixed(3)} ETH</div>
              </div>

              <div className="flex gap-3 mt-3">

                <button onClick={handleConnect}
                  className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold 
                  ${connected ? "bg-green-600" : "bg-purple-600 hover:bg-purple-700"}`}>
                  <FaWallet /> {connected ? "Connected" : "Connect Wallet"}
                </button>

                <button onClick={handleMint} disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-linear-to-r from-blue-500 to-blue-700 hover:opacity-95">
                  <BsFillLightningChargeFill /> {loading ? "Minting..." : "Mint Your Bully"}
                </button>

              </div>

              {txStatus && (
                <div className="mt-2 text-sm text-center text-gray-200 bg-[#021426] p-2 rounded">
                  {txStatus}
                </div>
              )}

              <div className="mt-3 flex items-center justify-between text-xs text-gray-400">
                <div>Network: <span className="text-gray-200 font-medium">Ethereum (Rinkeby/Goerli for test)</span></div>
                <button onClick={resetPreview} className="flex items-center gap-1 text-gray-300 hover:text-white">
                  <TbRefresh /> Randomize
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#071122] p-6 rounded-2xl border border-[#12233a]">
          <h3 className="text-2xl font-bold mb-3">Bully Holder Utilities</h3>
          <ul className="grid md:grid-cols-3 gap-4 text-gray-300">
            {Utilitie.map((item) => (
              <li key={item.id} className="p-4 bg-[#031226] rounded">
                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-sm mt-1">{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-4">Gallery — Recently Minted</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-[#031226] p-2 rounded-lg border border-[#12233a]">
                <div className="w-full h-28 bg-linear-to-br from-[#051326] to-[#04102a] rounded-md flex items-center justify-center text-gray-500">
                  Bully #{420 + i}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#071122] p-6 rounded-2xl border border-[#12233a]">
          <h3 className="text-2xl font-bold mb-3">FAQ</h3>
          <div className="space-y-3 text-gray-300">
            {faq.map((item) => (
              <div key={item.id}>
                <strong>{item.question}</strong>
                <p className="text-sm mt-1">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
