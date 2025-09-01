// src/pages/Home.jsx
import React, { useState } from "react";

const Home = () => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", query);
  };

  // Famous Anime Characters
  const characters = [
    { name: "Naruto Uzumaki", img: "https://i.imgur.com/3R0pQ6E.png" },
    { name: "Monkey D. Luffy", img: "https://i.imgur.com/0Z6w9K5.png" },
    { name: "Son Goku", img: "https://i.imgur.com/0h3K5hK.png" },
    { name: "Ichigo Kurosaki", img: "https://i.imgur.com/8pQZt6s.png" },
    { name: "Tanjiro Kamado", img: "https://i.imgur.com/zZ9xDqD.png" },
  ];

  // Most Watched Anime
  const mostWatched = [
    { name: "One Piece", img: "https://i.imgur.com/cLhG6qV.jpg" },
    { name: "Naruto", img: "https://i.imgur.com/TcG8Q0U.jpg" },
    { name: "Dragon Ball Z", img: "https://i.imgur.com/EBlNwSx.jpg" },
    { name: "Attack on Titan", img: "https://i.imgur.com/kVd5Q1F.jpg" },
    { name: "Demon Slayer", img: "https://i.imgur.com/5VY7M0J.jpg" },
  ];

  // Highest Rated Anime
  const highestRated = [
    { name: "Fullmetal Alchemist: Brotherhood", img: "https://i.imgur.com/zn4a0JG.jpg" },
    { name: "Steins;Gate", img: "https://i.imgur.com/fTk4QxW.jpg" },
    { name: "Hunter x Hunter", img: "https://i.imgur.com/1zNQZ0y.jpg" },
    { name: "Death Note", img: "https://i.imgur.com/7IBOwiV.jpg" },
    { name: "Your Name", img: "https://i.imgur.com/MTvR02M.jpg" },
  ];

  // Reusable Card Component
  const CardGrid = ({ title, items }) => (
    <>
      <h2 className="text-2xl font-semibold mb-6">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 mb-12">
        {items.map((anime, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-2xl shadow-md hover:scale-105 transition-transform duration-200 p-4 text-center"
          >
            <img
              src={anime.img}
              alt={anime.name}
              className="w-76 h-44 object-cover rounded-md mb-3 border-2 border-yellow-500"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/150x200.png?text=No+Image";
              }}
            />
            <p className="text-lg font-medium">{anime.name}</p>
          </div>
        ))}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center px-4 py-10">
      <h1 className="text-4xl font-bold mb-8">Welcome to AnimeHub!</h1>

      {/* Search Bar (one common design for all sections) */}
      <form
        onSubmit={handleSearch}
        className="flex w-full max-w-md bg-gray-800 rounded-2xl shadow-lg overflow-hidden mb-12"
      >
        <input
          type="text"
          placeholder="Search anime, movies, or series..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-grow px-4 py-3 text-gray-200 bg-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
        />
        <button
          type="submit"
          className="px-6 bg-pink-600 hover:bg-pink-700 transition-colors duration-200"
        >
          Search
        </button>
      </form>

      {/* Sections */}
      <CardGrid title="Famous Anime Characters" items={characters} />
      <CardGrid title="Most Watched Anime of All Time" items={mostWatched} />
      <CardGrid title="Highest Rated Anime" items={highestRated} />
    </div>
  );
};

export default Home;
