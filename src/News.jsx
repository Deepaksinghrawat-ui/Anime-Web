import React, { useEffect, useState } from "react";
import axios from "axios";

const News = () => {
  const [newsArticles, setNewsArticles] = useState([]);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get("https://api.jikan.moe/v4/top/anime");
        setNewsArticles(response.data.data.slice(0, 6)); // Get top 6
      } catch (error) {
        console.error("Error fetching news:", error);
      }
    };

    fetchNews();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-black py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center mb-12 text-white drop-shadow-lg">
        📰 Anime News
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {newsArticles.map((article) => (
          <div
            key={article.mal_id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 overflow-hidden transform hover:scale-105 transition duration-300"
          >
            <img
              src={article.images.jpg.image_url}
              alt={article.title}
              className="w-full h-60 object-cover"
            />
            <div className="p-6 text-white">
              <h2 className="text-xl font-bold mb-3">{article.title}</h2>
              <p className="text-gray-200 text-sm line-clamp-3">
                {article.synopsis || "No description available."}
              </p>

              <button className="bg-pink-600/80 hover:bg-pink-500 transition-colors mt-5 px-4 py-2 rounded-full shadow font-medium">
                Read More
              </button>

              {/* Extra Info */}
              <div className="flex gap-3 mt-4 text-xs">
                <span className="bg-indigo-600/70 px-3 py-1 rounded-full shadow">
                  🎬 Episodes: {article.episodes || "?"}
                </span>
                <span className="bg-green-600/70 px-3 py-1 rounded-full shadow">
                  🔥 Rank: {article.rank || "?"}
                </span>
                <span className="bg-pink-600/70 px-3 py-1 rounded-full shadow">
                  ⭐ Score: {article.score || "N/A"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default News;
