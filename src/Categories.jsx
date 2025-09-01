import React, { useEffect, useState } from "react";

const Category = () => {
  const [categories, setCategories] = useState([]);

  // Dummy category data (no API needed)
  useEffect(() => {
    setCategories([
      {
        id: 1,
        title: "Action",
        image: "https://cdn.myanimelist.net/images/anime/10/47347.jpg",
        count: "120+ Anime",
      },
      {
        id: 2,
        title: "Romance",
        image: "https://cdn.myanimelist.net/images/anime/5/17407.jpg",
        count: "90+ Anime",
      },
      {
        id: 3,
        title: "Fantasy",
        image: "https://cdn.myanimelist.net/images/anime/13/17405.jpg",
        count: "150+ Anime",
      },
      {
        id: 4,
        title: "Comedy",
        image: "https://cdn.myanimelist.net/images/anime/2/2539.jpg",
        count: "100+ Anime",
      },
      {
        id: 5,
        title: "Horror",
        image: "https://cdn.myanimelist.net/images/anime/1789/95088.jpg",
        count: "30+ Anime",
      },
      {
        id: 6,
        title: "Sci-Fi",
        image: "https://cdn.myanimelist.net/images/anime/4/19644.jpg",
        count: "70+ Anime",
      },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center mb-12 text-white drop-shadow-lg">
        📂 Categories
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg overflow-hidden 
                       border border-white/20 hover:scale-105 hover:shadow-2xl transition duration-300"
          >
            {/* Image */}
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-56 object-cover"
            />

            {/* Content */}
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">{cat.title}</h2>
              <p className="text-gray-300 text-sm mb-4">{cat.count}</p>

              <button className="bg-pink-600/80 hover:bg-pink-500 transition-colors px-5 py-2 rounded-full shadow font-medium">
                Explore
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
