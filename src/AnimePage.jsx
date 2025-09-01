import React, { useState, useEffect } from "react";
import axios from "axios";

const fallbackCategories = [
  {
    id: 1,
    name: "Action",
    description: "Explosive battles, heroes, and epic fights await you.",
    image:
      "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
    count: "120+ Anime",
  },
  {
    id: 2,
    name: "Romance",
    description: "Love stories that will make your heart race.",
    image:
      "https://cdn.myanimelist.net/images/anime/5/17407.jpg",
    count: "90+ Anime",
  },
  {
    id: 3,
    name: "Fantasy",
    description: "Dive into magical worlds and mythical adventures.",
    image:
      "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
    count: "150+ Anime",
  },
  {
    id: 4,
    name: "Comedy",
    description: "Laugh out loud with the funniest anime series.",
    image:
      "https://cdn.myanimelist.net/images/anime/2/2539.jpg",
    count: "100+ Anime",
  },
  {
    id: 5,
    name: "Horror",
    description: "Spine-chilling anime that will haunt your dreams.",
    image:
      "https://cdn.myanimelist.net/images/anime/1789/95088.jpg",
    count: "30+ Anime",
  },
  {
    id: 6,
    name: "Sci-Fi",
    description: "Futuristic tech, space travel, and new realities.",
    image:
      "https://cdn.myanimelist.net/images/anime/4/19644.jpg",
    count: "70+ Anime",
  },
];

const CategoryPage = () => {
  const [categories, setCategories] = useState(fallbackCategories);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // Fake fetch simulation — replace with real if needed
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setCategories(fallbackCategories); // keep fallback as final data
      } catch (err) {
        console.log("⚠️ Using fallback categories...");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-black">
        <p className="text-white text-xl animate-pulse">⏳ Loading Categories...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-black p-6">
      <h1 className="text-4xl font-extrabold text-center mb-12 text-white drop-shadow-lg">
        📂 Anime Categories
      </h1>

      <div className="max-w-6xl mx-auto space-y-10">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl p-6 flex flex-col md:flex-row items-center gap-6 border border-white/20"
          >
            {/* Image */}
            <img
              src={cat.image}
              alt={cat.name}
              className="w-48 md:w-60 rounded-xl shadow-lg transform hover:scale-105 transition"
            />

            {/* Info */}
            <div className="text-center md:text-left text-white space-y-3">
              <h2 className="text-2xl font-extrabold">{cat.name}</h2>
              <p className="text-gray-200 text-sm line-clamp-3">{cat.description}</p>

              {/* Stats */}
              <div className="flex flex-wrap gap-4 mt-3 text-sm">
                <span className="bg-indigo-600/70 px-3 py-1 rounded-full shadow">
                  📺 {cat.count}
                </span>
                <span className="bg-pink-600/70 px-3 py-1 rounded-full shadow">
                  ⭐ Popular Genre
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryPage;
