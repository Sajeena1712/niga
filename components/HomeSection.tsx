import React from "react";
import Image from "next/image";

const logoColors = {
  red: "#E03C31",
  blue: "#2541B2",
  green: "#3AB795",
  yellow: "#F1B127",
};

const cards = [
  { title: "Our Story", icon: "📖", color: logoColors.red, description: "A family-driven brand delivering authentic South Indian flavors since 2008." },
  { title: "Our Mission", icon: "🎯", color: logoColors.blue, description: "To deliver fresh, authentic Indian food made with tradition and care, nourishing families with quality, convenience, and trust." },
  { title: "Our Vision", icon: "👁️", color: logoColors.green, description: "To be the leading brand in authentic Indian cuisine, expanding reach across the nation while maintaining our cultural roots." },
  { title: "Our Values", icon: "🌟", color: logoColors.yellow, description: "Quality, authenticity, customer satisfaction, innovation, and sustainable practices at the heart of everything we do." },
];

const services = [
  { title: "Authentic Batter Production", icon: "🥣", color: logoColors.red },
  { title: "Ready-to-Cook Products", icon: "🍱", color: logoColors.blue },
  { title: "Ready-to-Eat Items", icon: "🍽️", color: logoColors.green },
  { title: "Sambar & Pickles", icon: "🥄", color: logoColors.yellow },
  { title: "Vegan and Vegetarian Products", icon: "🥦", color: logoColors.red },
  { title: "Food Safety & Quality Assurance", icon: "🔒", color: logoColors.blue },
  { title: "Packaging Innovation", icon: "📦", color: logoColors.green },
  { title: "Nationwide Distribution", icon: "🚚", color: logoColors.yellow },
  { title: "Customer Support", icon: "📞", color: logoColors.red },
];

export default function HomeSection() {
  return (
    <section
      className="w-full min-h-screen px-6 py-12"
      style={{
        background: "linear-gradient(to bottom, #E8EEF7, white)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* PRIYEMS logo top center */}
      <div className="flex justify-center mb-12">
        <Image
          src="/logo.png"
          alt="PRIYEMS Logo"
          width={180}
          height={80}
          priority
        />
      </div>

      {/* Top cards: Our Story, Our Mission, Our Vision */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 mb-16">
        {cards.map(({ title, icon, color }) => (
          <div
            key={title}
            className="flex-1 bg-white rounded-lg shadow-lg p-8 flex flex-col items-center text-center transform hover:scale-105 transition-transform duration-300 cursor-default"
            style={{ borderTop: `4px solid ${color}` }}
          >
            <div className="text-5xl mb-4" style={{ color: color }}>
              {icon}
            </div>
            <h3 className="text-2xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-600 max-w-xs">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>
        ))}
      </div>

      {/* Our Services heading with underline */}
      <div className="max-w-7xl mx-auto text-center mb-8">
        <h2 className="text-4xl font-bold relative inline-block text-gray-800 mb-4">
          Our Services
          <span className="block h-1 w-20 bg-gradient-to-r from-red-500 via-blue-500 to-green-500 rounded mt-2 mx-auto"></span>
        </h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Explore our wide range of high-quality services tailored to your needs.
        </p>
      </div>

      {/* Services grid: 9 boxes */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
        {services.map(({ title, icon, color }) => (
          <div
            key={title}
            className="rounded-lg shadow-md bg-white p-6 flex items-center gap-4 cursor-default hover:shadow-xl transition-shadow duration-300"
            style={{ borderLeft: `4px solid ${color}`, borderRadius: '12px' }}
          >
            <div
              className="text-4xl"
              style={{ color: color }}
              aria-label={title + " icon"}
            >
              {icon}
            </div>
            <div className="text-lg font-semibold text-gray-800">{title}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
