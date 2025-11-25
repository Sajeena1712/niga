"use client";

import React, { useState } from "react";
import Image from "next/image";
import BubbleCard from "@/components/BubbleCard";
import Timeline from "@/components/Timeline";
import Carousel from "@/components/Carousel";
import MapDistribution from "@/components/MapDistribution";
import LeavesBackground from "@/components/LeavesBackground";
import MissionVisionSection from "@/components/MissionVisionSection";

export default function About() {
  // Example product categories for carousel
  const productCategories = [
    "Idli Batter",
    "Dosa Batter",
    "Pickles",
    "Ready-to-Eat",
    "Specialty Items",
  ];

  // Milestones for Timeline
  const milestones = [
    { year: 2008, milestone: "Company founded in Detroit" },
    { year: 2010, milestone: "Expanded to Illinois & Ohio" },
    { year: 2013, milestone: "Expanded to East Coast states (NJ, MA, PA, MD, VA)" },
    { year: "2018–2025", milestone: "Now available in 30+ US states" },
  ];

  // Goals list for Goals Section
  const goals = [
    { title: "Food Safety", icon: "🛡️" },
    { title: "Vegan & Veg Products", icon: "🥦" },
    { title: "Variety of Flavors", icon: "🌶️" },
    { title: "Easy Packaging", icon: "📦" },
    { title: "Fast Distribution", icon: "🚚" },
    { title: "Best Customer Support", icon: "🎧" },
  ];

  // State for toggling expanded story description
  const [showMore, setShowMore] = useState(false);

  // Short description text
  const shortDescription = `Yem Foods LLC began in 2008 with a small, family-driven mission to bring authentic South Indian batter to homes in the USA. What started in Detroit has now grown into a trusted brand loved across 30+ states.`;

  // Expanded description text (multi-line string)
  const expandedDescription = (
    <>
      <p>
        Yem Foods LLC was founded in 2008 by Pradeepan Srinivasan, supported by his wife Priya and his in-laws Jaya & Ramanathan. The journey began with small-scale batter production in Detroit, Michigan.
      </p>
      <p>
        By 2010, the business expanded to Illinois and Ohio, followed by the launch of Sambar, made using a traditional powder recipe from Pradeepan’s mother, Vanitha Srinivasan. Consumer love helped the company grow, and the product lineup soon included Lemon Pickles, Adai Batter, Pesarattu Batter, and Ragi Batter.
      </p>
      <p>
        By 2013, Yem Foods reached the East Coast, supplying to states such as New Jersey, Massachusetts, Pennsylvania, Maryland, and Virginia.
      </p>
      <p>
        Today, Priyems products are proudly available in 30+ states across the USA, delivering authentic homemade taste to families nationwide.
      </p>
    </>
  );

  return (
    <main className="min-h-screen bg-cream px-6 md:px-16 py-12 text-gray-800 font-sans relative overflow-hidden">
      <LeavesBackground />

      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between mb-20 relative">
        {/* Left Text */}
        <div className="md:w-1/2 space-y-6 z-10">
          <h1 className="text-4xl md:text-5xl font-semibold text-green-600 font-heading leading-tight">
            Crafted with Tradition. Delivered with Care.
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-xl">
            Fresh, authentic, ready-to-cook Indian food — made with love since 2008.
          </p>
          <div className="space-x-4 mt-6">
            <button className="bg-green-600 text-white px-6 py-2 rounded btn-pulse shadow-lg hover:shadow-xl transition duration-300">
              Explore Products
            </button>
            <button className="bg-yellow-400 text-gray-900 px-6 py-2 rounded shadow-md hover:shadow-lg transition duration-300">
              Find Near You
            </button>
          </div>
        </div>
        {/* Right Image with floating bubbles */}
        <div className="md:w-1/2 relative mt-10 md:mt-0 flex justify-center items-center">
          <Image
            src="/hero.jpg"
            alt="Dosa batter, idli, chutney"
            width={400}
            height={400}
            className="rounded-lg shadow-lg"
            priority
          />
          {/* Floating bubbles */}
          <div className="absolute top-10 left-10 w-16 h-16 bg-yellow-300 rounded-full opacity-60 float-animation"></div>
          <div className="absolute bottom-20 right-20 w-20 h-20 bg-green-400 rounded-full opacity-50 float-animation-slow"></div>
          <div className="absolute top-24 right-32 w-12 h-12 bg-red-400 rounded-full opacity-60 float-animation-fast"></div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="relative mb-20 rounded-xl p-8 flex flex-col md:flex-row gap-8 items-center justify-between overflow-hidden bg-gradient-to-br from-[#331a0a] via-[#2b1206] to-[#1a0f05] shadow-[inset_0_0_200px_20px_rgba(255,215,0,0.6)]">
        {/* Layered warm spotlight and cinematic glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="w-[400px] h-[400px] bg-gradient-radial from-yellow-400/40 via-transparent to-transparent rounded-full blur-3xl left-1/3 top-1/2 absolute translate-x-[-50%] translate-y-[-50%]"></div>
          <div className="w-[600px] h-[200px] bg-gradient-radial from-yellow-600/50 via-transparent to-transparent rounded-full blur-[100px] left-1/3 top-1/3 absolute translate-x-[-50%] translate-y-[-50%]"></div>
        </div>

        {/* Left side: Title and paragraph */}
        <div className="md:w-1/2 z-10 space-y-6 text-white font-serif">
          <h2 className="text-5xl font-semibold font-heading tracking-wide drop-shadow-md" style={{color: "#d4af37"}}>
            Our Story
          </h2>
          <p className="text-lg leading-relaxed max-w-md text-[#f9e6b3] select-text">
            {shortDescription}
            {!showMore && (
              <button
                className="ml-2 underline font-semibold text-[#d4af37] hover:text-yellow-400 transition duration-300"
                onClick={() => setShowMore(true)}
                aria-label="Learn more about our story"
              >
                Learn More →
              </button>
            )}
          </p>
          {showMore && (
            <div className="mt-4 leading-relaxed max-w-md space-y-4 text-[#f9e6b3]">
              {expandedDescription}
              <button
                onClick={() => setShowMore(false)}
                className="underline font-semibold text-[#d4af37] hover:text-yellow-400 transition duration-300"
                aria-label="Show less about our story"
              >
                Show Less ↑
              </button>
            </div>
          )}
          <Timeline milestones={milestones} />
        </div>

        {/* Right side: Placeholder for 3D matte floating objects */}
        <div className="md:w-1/2 relative flex justify-center items-center z-10">
          {/* Placeholder box with premium dark gradient and glow - to be replaced with 3D matte floating objects */}
          <div
            className="w-80 h-80 rounded-3xl shadow-[0_8px_32px_0_rgba(255,215,0,0.35)] bg-gradient-to-br from-[#3e2a14] via-[#5b4123] to-[#2c1f0f]"
            style={{
              boxShadow: "inset 8px 8px 20px #663d00, inset -8px -8px 20px #ffcf4b",
              transformStyle: "preserve-3d",
              transform: "perspective(700px) rotateX(10deg) rotateY(-10deg)",
            }}
          >
            {/* This area will later be used for the actual floating 3D matte circles and curves */}
          </div>
        </div>
      </section>

      {/* Goals Section */}
      <section className="flex flex-wrap justify-center gap-8 mb-20">
        {goals.map(({ title, icon }) => (
          <BubbleCard key={title} title={title} icon={icon} />
        ))}
      </section>

      {/* Mission + Vision Section */}
      <MissionVisionSection />

      {/* Our Values Section */}
      <section className="flex flex-col md:flex-row items-center mb-20 relative bg-yellow-50 rounded-xl p-8 overflow-hidden">
        {/* Left Text */}
        <div className="md:w-1/2 z-10 space-y-6">
          <h2 className="text-4xl font-semibold text-yellow-700 font-heading">Our Values</h2>
          <p className="max-w-lg text-gray-800 font-serif">
            Quality, authenticity, customer satisfaction, innovation, and sustainable practices are at the heart of everything we do. We believe in creating lasting relationships with our customers through trust and excellence.
          </p>
          <button className="bg-yellow-500 text-white px-6 py-2 rounded btn-pulse shadow-lg hover:shadow-xl transition duration-300">
            Learn More &rarr;
          </button>
        </div>
        {/* Right animated bubbles */}
        <div className="md:w-1/2 relative mt-10 md:mt-0">
          {/* Rising bubbles */}
          <div className="absolute w-6 h-6 bg-green-300 rounded-full opacity-60 animate-[float_1.2s_ease-in-out_infinite] left-16 bottom-14"></div>
          <div className="absolute w-8 h-8 bg-blue-400 rounded-full opacity-70 animate-[float_0.8s_ease-in-out_infinite] left-32 bottom-24"></div>
          <div className="absolute w-5 h-5 bg-red-400 rounded-full opacity-50 animate-[float_1s_ease-in-out_infinite] left-48 bottom-6"></div>
          {/* Image illustration placeholder */}
          <Image
            src="/values-illustration.jpg"
            alt="Values illustration"
            width={350}
            height={350}
            className="rounded-lg shadow-lg relative z-10"
          />
        </div>
      </section>

      {/* Product Category Preview Section */}
      <section className="mb-20">
        <h2 className="text-3xl font-semibold text-green-700 mb-6 font-heading text-center">
          Explore Our Product Categories
        </h2>
        <Carousel items={productCategories} />
      </section>

      {/* Map + Distribution Section */}
      <section className="mb-20 px-4 py-8 bg-green-100 rounded-xl">
        <h2 className="text-3xl font-semibold text-green-800 mb-4 font-heading text-center">
          Serving families across the United States
        </h2>
        <p className="text-center mb-6 max-w-xl mx-auto text-gray-700 font-serif">
          One fresh meal at a time.
        </p>
        <MapDistribution />
      </section>

      {/* Footer Section */}
      <footer className="bg-green-900 text-green-200 rounded-t-xl p-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-8">
          <nav className="flex flex-col space-y-2">
            <h3 className="font-semibold mb-2">Menu</h3>
            <a href="/" className="hover:text-yellow-400">
              Home
            </a>
            <a href="/products" className="hover:text-yellow-400">
              Products
            </a>
            <a href="/about" className="hover:text-yellow-400">
              About Us
              About Us
            </a>ref="/contact" className="hover:text-yellow-400">
            <a href="/contact" className="hover:text-yellow-400">
              Contact
            </a>
          </nav>
          <nav className="flex flex-col space-y-2">
          <nav className="flex flex-col space-y-2">ort</h3>
            <h3 className="font-semibold mb-2">Support</h3>
            <a href="#" className="hover:text-yellow-400">
              Terms
            </a>ref="#" className="hover:text-yellow-400">
            <a href="#" className="hover:text-yellow-400">
              Privacy
            </a>
          </nav>
          <div className="flex flex-col space-y-2">
          <div className="flex flex-col space-y-2">act</h3>
            <h3 className="font-semibold mb-2">Contact</h3>
            <p>📞 +1-888-209-8399</p>
            <p>{" "}
              📧{" "}="mailto:contact@priyems.com" className="hover:text-yellow-400">
              <a href="mailto:contact@priyems.com" className="hover:text-yellow-400">
                contact@priyems.com
              </a>
            </p> WhatsApp</p>
            <p>💬 WhatsApp</p>
          </div>
        </div>
        <div className="mt-8 border-t border-green-800 pt-4 text-center text-sm text-green-400">
        <div className="mt-8 border-t border-green-800 pt-4 text-center text-sm text-green-400">
          © YEM Foods LLC 2025 — All Rights Reserved
        </div>
      </footer>
    </main>
  );
}