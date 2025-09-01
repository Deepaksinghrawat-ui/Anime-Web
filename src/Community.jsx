import React, { useEffect, useState } from "react";
import axios from "axios";

const Community = () => {
  const [forumTopics, setForumTopics] = useState([]);

  useEffect(() => {
    const fetchForumTopics = async () => {
      try {
        const response = await axios.get("https://api.jikan.moe/v4/top/manga");
        setForumTopics(response.data.data.slice(0, 6)); // Top 6 topics
      } catch (error) {
        console.error("Error fetching forum topics:", error);
      }
    };

    fetchForumTopics();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-black py-12 px-6">
      <h1 className="text-4xl font-extrabold text-center mb-12 text-white drop-shadow-lg">
        🌐 Community
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
        {forumTopics.map((topic) => (
          <div
            key={topic.mal_id}
            className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 overflow-hidden transform hover:scale-105 transition duration-300"
          >
            <img
              src={topic.images.jpg.image_url}
              alt={topic.title}
              className="w-full h-60 object-cover"
            />
            <div className="p-6 text-white flex flex-col">
              <h2 className="text-xl font-bold mb-3 line-clamp-2">{topic.title}</h2>
              <p className="text-gray-200 text-sm mb-3 line-clamp-3">
                By {topic.authors?.[0]?.name || "Unknown Author"}
              </p>
              <p className="text-gray-200 text-sm mb-3 line-clamp-3">
                {topic.scored_by ? `${topic.scored_by} comments` : "No comments"}
              </p>

              <button className="bg-pink-600/80 hover:bg-pink-500 transition-colors mt-auto px-4 py-2 rounded-full shadow font-medium">
                Join Discussion
              </button>

              {/* Extra Info */}
              <div className="flex gap-3 mt-4 text-xs">
                <span className="bg-indigo-600/70 px-3 py-1 rounded-full shadow">
                  📖 Volumes: {topic.volumes || "?"}
                </span>
                <span className="bg-green-600/70 px-3 py-1 rounded-full shadow">
                  ⭐ Score: {topic.score || "N/A"}
                </span>
                <span className="bg-pink-600/70 px-3 py-1 rounded-full shadow">
                  🔥 Rank: {topic.rank || "?"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
