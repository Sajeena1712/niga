import React from "react";
import FloatingShapesBackground from "./FloatingShapesBackground";

const MissionVisionSection = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl my-20 px-8 py-16 bg-transparent max-w-7xl mx-auto">
      {/* Background with floating shapes */}
      <FloatingShapesBackground />

      <div className="relative z-10 flex flex-col md:flex-row gap-12 justify-center">
        {/* Our Mission Card */}
        <div className="glass-card flex-1 backdrop-blur-xl bg-white/20 border-white/40 shadow-[0_8px_32px_0_rgba(255,255,255,0.15)] rounded-3xl p-8 flex flex-col justify-between hover:shadow-[0_20px_40px_rgba(195,152,81,0.3)] transition-shadow duration-500">
          <h2 className="font-serif text-4xl font-bold text-[#B6CF9D] mb-6 drop-shadow-md">
            Our Mission
          </h2>
          <p className="font-serif text-lg text-[#f9e6b3] leading-relaxed flex-grow">
            Priyems is committed to delivering fresh, authentic Indian food prepared with tradition and care. We aim to nourish families with quality, convenience, and trust.
          </p>
          <button className="mt-8 self-start bg-gradient-to-r from-[#F4C542] to-[#C39851] text-green-900 font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            Learn More &rarr;
          </button>
        </div>

        {/* Our Vision Card */}
        <div className="glass-card flex-1 backdrop-blur-xl bg-white/20 border-white/40 shadow-[0_8px_32px_0_rgba(255,255,255,0.15)] rounded-3xl p-8 flex flex-col justify-between hover:shadow-[0_20px_40px_rgba(244,197,66,0.3)] transition-shadow duration-500">
          <h2 className="font-serif text-4xl font-bold text-[#FFC191] mb-6 drop-shadow-md">
            Our Vision
          </h2>
          <p className="font-serif text-lg text-[#fbf5d8] leading-relaxed flex-grow">
            To be the most trusted Indian food brand in the USA, celebrated for upholding food safety, honoring heritage recipes, and promoting vegan & vegetarian lifestyles—all delivered with a friendly, warm, and authentic home-cooked feel.
          </p>
          <button className="mt-8 self-start bg-gradient-to-r from-[#FCDC7D] to-[#F4C542] text-green-900 font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition duration-300">
            Discover More &rarr;
          </button>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
