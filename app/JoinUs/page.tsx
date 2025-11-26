"use client";
import React, { useState } from "react";

export default function JoinUsNFT() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      setSuccess("Your application has been submitted successfully!");
      setForm({ name: "", email: "", role: "", message: "" });
    } else {
      setSuccess("Something went wrong!");
    }
    setLoading(false);
  };

  return (
    <section className="relative w-full  bg-[#000A1A] text-white px-6 pt-30">

      <div className="absolute inset-0 z-30 pointer-events-none">
        <div className="w-72 h-72 bg-purple-600/30 blur-[250px] rounded-full absolute z-30 top-50 left-10"></div>
        <div className="w-72 h-72 bg-blue-500/30 blur-[250px] rounded-full absolute  z-30 bottom-10 right-10"></div>
      </div>

      {/* HERO */}
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold tracking-widest bg-linear-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
          Join Our NFT Team
        </h1>
        <p className="text-gray-300 mt-5 text-lg">
          Become a part of an exclusive mission to build the future of digital collectibles,
          Web3 identity, and blockchain-powered experiences.
        </p>
      </div>

      {/* WHY JOIN SECTION */}
      <div className="max-w-5xl mx-auto mt-16 grid md:grid-cols-3 gap-6">
        <div className="bg-[#111] border border-purple-700/50 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-purple-400">🚀 Fast Growing Project</h3>
          <p className="text-sm text-gray-300 mt-2">
            Work on one of the fastest-growing NFT communities with global users.
          </p>
        </div>

        <div className="bg-[#111] border border-purple-700/50 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-purple-400">🎨 Creative Freedom</h3>
          <p className="text-sm text-gray-300 mt-2">
            Whether you’re a designer, developer, or artist — bring your imagination to life.
          </p>
        </div>

        <div className="bg-[#111] border border-purple-700/50 p-6 rounded-xl shadow-lg">
          <h3 className="text-xl font-bold text-purple-400">💎 Web3 Community</h3>
          <p className="text-sm text-gray-300 mt-2">
            Work closely with passionate blockchain, crypto, and NFT creators.
          </p>
        </div>
      </div>

      {/* FORM */}
      <div className="max-w-xl mx-auto mt-20 bg-[#0d0d0d] border border-purple-600 p-8 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-6 text-purple-400">Apply Now</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full bg-black border border-gray-700 p-3 rounded text-white"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full bg-black border border-gray-700 p-3 rounded text-white"
            required
          />

          <select
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            className="w-full bg-black border border-gray-700 p-3  rounded text-white"
            required
          >
            <option value="">Select Role</option>
            <option value="designer">NFT Artist / Designer</option>
            <option value="developer">Blockchain Developer</option>
            <option value="community">Community Manager</option>
            <option value="marketing">Marketing & Growth</option>
          </select>

          <textarea
            placeholder="Tell us why you want to join..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-black border border-gray-700 p-3 rounded text-white min-h-[120px]"
          />

          {/* SUBMIT BUTTON */}
          <button type="submit"
            disabled={loading}
            className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg text-white font-bold transition">
            {loading ? "Submitting..." : "Submit Application"}
          </button>
        </form>

        {/* SUCCESS MESSAGE */}
        {success && (
          <p className="text-center text-green-400 mt-4">{success}</p>
        )}
      </div>
  
        {/* Buttons */}
        <div className="flex justify-center gap-6 mt-12">
          
          {/* Discord Button */}
          <a
            href="#"
            className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-[#232b47] border border-purple-500/40 hover:border-purple-400 transition-all shadow-[0_0_20px_rgba(149,76,233,0.3)] hover:shadow-purple-500/40"
          >
            <img src="https://cdn-icons-png.flaticon.com/512/5968/5968756.png" className="w-7" />
            <span className="text-lg group-hover:text-purple-300 transition">Join our Discord</span>
          </a>

          {/* Twitter Button */}
          <a
            href="#"
            className="group flex items-center gap-3 px-8 py-4 rounded-xl bg-[#232b47] border border-blue-500/40 hover:border-blue-400 transition-all shadow-[0_0_20px_rgba(76,141,255,0.3)] hover:shadow-blue-500/40"
          >
            <img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" className="w-7 invert" />
            <span className="text-lg group-hover:text-blue-300 transition">Follow on Twitter</span>
          </a>

        </div>
    </section>
  );
}
