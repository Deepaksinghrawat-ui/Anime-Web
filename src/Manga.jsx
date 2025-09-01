import React, { useEffect, useState } from "react";
import axios from "axios";

const Manga = () => {
  const [mangaList, setMangaList] = useState([]);
  const [expandedDescriptions, setExpandedDescriptions] = useState({});

  useEffect(() => {
    const fetchManga = async () => {
      try {
        const response = await axios.get("https://api.jikan.moe/v4/top/manga");
        setMangaList(response.data.data.slice(0, 30)); // Top 30 manga
      } catch (error) {
        console.error("Error fetching manga:", error);
      }
    };

    fetchManga();
  }, []);

  const toggleDescription = (id) => {
    setExpandedDescriptions((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-black py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center mb-12 text-white drop-shadow-lg">
        📚 Top Manga
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {mangaList.map((manga) => (
          <div
            key={manga.mal_id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 overflow-hidden transform hover:scale-105 transition duration-300"
          >
            <img
              src={manga.images.jpg.image_url}
              alt={manga.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 text-white">
              <h2 className="text-2xl font-bold mb-2">{manga.title}</h2>
              <p
                className={`text-gray-200 text-sm ${
                  expandedDescriptions[manga.mal_id] ? "" : "line-clamp-3"
                }`}
              >
                {manga.synopsis || "No description available."}
              </p>

              {manga.synopsis && (
                <button
                  onClick={() => toggleDescription(manga.mal_id)}
                  className="text-pink-400 hover:text-pink-500 mt-3 inline-block font-medium"
                >
                  {expandedDescriptions[manga.mal_id]
                    ? "Read Less"
                    : "Read More"}
                </button>
              )}

              {/* Extra Info */}
              <div className="flex flex-wrap gap-3 mt-4 text-xs">
                <span className="bg-indigo-600/70 px-3 py-1 rounded-full shadow">
                  📖 Volumes: {manga.volumes || "?"}
                </span>
                <span className="bg-pink-600/70 px-3 py-1 rounded-full shadow">
                  ⭐ Score: {manga.score || "N/A"}
                </span>
                <span className="bg-green-600/70 px-3 py-1 rounded-full shadow">
                  🔥 Rank: {manga.rank || "?"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Manga;
