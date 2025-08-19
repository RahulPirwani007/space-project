import React from "react";
import { motion } from "framer-motion";

const GalaxyTheme = () => {
  const sections = [
    {
      title: "Exploring the Universe",
      description:
        "Discover the vastness of the cosmos, from distant galaxies to the planets in our solar system 🚀",
      image: "/images/milkyway.jpeg",
    },
    {
      title: "Galaxies",
      description:
        "Marvel at the beauty of distant galactic systems, each with its own unique structure and mysteries 🌍",
      image: "/images/galaxy.jpeg",
    },
    {
      title: "Planets",
      description:
        "Learn more about the diverse planets in our solar system, from the gas giants to the rocky terrestrial worlds 🪐",
      image: "/images/planets.jpg",
    },
  ];

  const cards = [
    {
      title: "Apollo 11",
      desc: "The first mission to land humans on the Moon in 1969.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVcMRlom_efRAgeKL6aD1VzsSaH0VORt865Q&s",
    },
    {
      title: "James Webb Telescope",
      desc: "Unveiling the deepest parts of the universe with infrared vision.",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx3LBo4iCqQZuA_uxbBWuLGpXpv9MjdEseCw&s",
    },
    {
      title: "International Space Station",
      desc: "A habitable satellite orbiting Earth since 1998.",
      img: "https://www.aljazeera.com/wp-content/uploads/2019/06/98efa5fb0c684af1b839e8577b59b96d_18.jpeg?resize=770%2C513&quality=80",
    },
  ];
  return (
    <div className="w-full bg-black text-white relative overflow-hidden">
     {/* 3d spline hai */}
      {/* <div className="w-full h-screen relative z-10">
        <iframe
          src="https://my.spline.design/logoreveal-F1tPYJprE0j9LFYyFdYQ6Avu/"
          frameBorder="0"
          width="100%"
          height="100%"
          title="Logo Reveal"
          className="absolute top-0 left-0 w-full h-full z-0"
        />
        <div className="absolute z-10 top-0 left-0 w-full h-full flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-5xl md:text-6xl font-bold">
            Welcome to SpaceX Portal 🌌
          </h1>
          <p className="mt-4 text-lg text-gray-300 max-w-xl">
            Your journey to the stars begins here.
          </p>
        </div>
      </div> */}

      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
      >
        <source
          src="https://static.vecteezy.com/system/resources/previews/005/255/101/mp4/night-starry-skies-with-white-blinking-stars-free-video.mp4"
          type="video/mp4"
        />
      </video>

      {sections.map((section, index) => (
        <motion.section
          key={index}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="min-h-screen flex flex-col items-center justify-center text-center px-4 py-20 z-10 relative"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            {section.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
            {section.description}
          </p>
          <img
            src={section.image}
            alt={section.title}
            className="max-w-xl w-full rounded-lg shadow-2xl"
          />
        </motion.section>
      ))}

      <section className="bg-transparent py-20 px-6 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
          Explore More 🚀
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="w-full max-w-xs h-[380px] mx-auto relative transition-transform duration-300 hover:scale-105"
            >
              <div className="glass-card">
                <div className="p-4 relative z-10">
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-40 object-cover rounded-lg mb-4"
                  />
                  <h3 className="text-xl font-bold text-white mb-2">
                    {card.title}
                  </h3>
                  <p className="text-gray-300 text-sm">{card.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="relative z-10 bg-gradient-to-br from-indigo-900 via-purple-900 to-black py-20 px-6 text-center text-white">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold mb-4"
        >
          Ready for Lift-off? 🌠
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-lg max-w-2xl mx-auto text-gray-300"
        >
          Sign up to receive updates about future missions, discoveries, and
          exclusive content.
        </motion.p>
        <motion.button
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white text-black px-6 py-3 rounded-full text-lg font-semibold hover:bg-gray-200 transition"
        >
          Join the Mission
        </motion.button>
      </section>

      <section className="py-20 px-6 text-center bg-black z-10 relative">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Journey Through Space
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <video
            controls
            autoPlay
            loop
            className="w-full rounded-xl shadow-xl border border-gray-700"
          >
            <source
              src="https://media.istockphoto.com/id/460370424/video/asteroid-field.mp4?s=mp4-640x640-is&k=20&c=VEVxCCackYqLjn3rQF6Cbfco3G6KmVJeatNaLcvN45o="
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </motion.div>
      </section>

      <footer className="text-center py-8 text-gray-400 border-t border-gray-700 bg-black z-10 relative">
        <p>© 2025 SpaceX Galaxy — Designed with 🌌 by Rahul Pirwani</p>
      </footer>
    </div>
  );
};

export default GalaxyTheme;
