import React, { useState, useEffect } from "react";
import axios from "axios"; // or use fetch

function Banner() {
  const [bannerMovie, setBannerMovie] = useState({});

  useEffect(() => {
    // Fetching trending movies from TMDB API (Replace with your actual API key)
    axios
      .get(
        `https://api.themoviedb.org/3/trending/movie/day?api_key=6577e663a72fdc7f501a7a36e1f13bb1&language=en-US`,
      )
      .then((res) => {
        const results = res.data.results;
        if (results.length > 0) {
          // Pick a random index from the results array
          const randomIndex = Math.floor(Math.random() * results.length);
          const randomMovie = results[randomIndex];

          setBannerMovie({
            title: randomMovie.title || randomMovie.name,
            backdrop_path: `https://image.tmdb.org/t/p/original${randomMovie.backdrop_path}`,
          });
        }
      })
      .catch((err) => {
        console.log("Error fetching banner movie:", err);
      });
  }, []);

  return (
    <div
      className="h-[20vh] md:h-[75vh] bg-cover bg-center flex items-end"
      style={{
        backgroundImage: `url(${bannerMovie.backdrop_path})`,
      }}
    >
      <div className="text-white text-xl text-center w-full bg-gray-900/60 p-4">
        {bannerMovie.title}
      </div>
    </div>
  );
}

export default Banner;
