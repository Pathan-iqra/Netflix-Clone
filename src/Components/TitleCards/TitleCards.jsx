import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1Y2JkMDhmZjUzZjRkN2I0ODNjMDU4NmVmYmVjNzA0ZCIsIm5iZiI6MTc1NzgzODQzOC42MTQsInN1YiI6IjY4YzY3YzY2MGE5YmQ4ZTY4ZWM4ZmUwNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.rdiQrdB1miXZp3wf72CsQIX-IT_o9X2tfl7im6y0pq8",
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));
  }, [category]);

  return (
    <div className="mt-12 mb-8 px-6">
      {/* Section Title */}
      <h2 className="mb-5 text-xl font-bold text-white tracking-wide">
        {title ? title : "Popular on Netflix"}
      </h2>

      {/* Cards Row */}
      <div className="flex gap-4 overflow-x-scroll scrollbar-hide">
        {apiData.map((card, index) => (
          <Link
            to={`/player/${card.id}`}
            key={index}
            className="relative flex-shrink-0 w-[220px] transform transition duration-300 hover:scale-110 hover:z-20"
          >
            {/* Card with overlay */}
            <div className="relative rounded-lg overflow-hidden shadow-lg">
              <img
                src={`https://image.tmdb.org/t/p/w500${card.backdrop_path}`}
                alt={card.title}
                className="w-full h-36 object-cover transition duration-300 group-hover:brightness-110"
              />

              {/* Gradient Overlay */}
              <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/80 to-transparent"></div>

              {/* Movie Title */}
              <p className="absolute bottom-2 left-2 right-2 text-sm font-semibold text-white truncate">
                {card.title}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

{
  /*import { useEffect, useState } from "react";
import cards_data from "../../assets/Card-data";
import { Link } from "react-router-dom";

export const TitleCards = ({ title, category }) => {
  const [apiData, setApiData] = useState([]);
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization:
        "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI1Y2JkMDhmZjUzZjRkN2I0ODNjMDU4NmVmYmVjNzA0ZCIsIm5iZiI6MTc1NzgzODQzOC42MTQsInN1YiI6IjY4YzY3YzY2MGE5YmQ4ZTY4ZWM4ZmUwNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.rdiQrdB1miXZp3wf72CsQIX-IT_o9X2tfl7im6y0pq8",
    },
  };

  useEffect(() => {
    fetch(
      `https://api.themoviedb.org/3/movie/${
        category ? category : "now_playing"
      }?language=en-US&page=1`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results))
      .catch((err) => console.error(err));
  }, [category]);

  return (
    <div className="mt-[50px] mb-[30px]">
      <h2 className="mb-2 text-lg font-semibold">
        {title ? title : "Popular on Netflix"}
      </h2>
      <div className="flex gap-[10px] overflow-x-scroll scrollbar-hide">
        {apiData.map((card, index) => {
          return (
            <Link
              to={`/player/${card.id}`}
              key={index}
              className="flex-shrink-0 w-[240px] rounded-md cursor-pointer"
            >
              <img
                src={`https://image.tmdb.org/t/p/w500` + card.backdrop_path}
                alt=""
              />
              <p className="mt-1 text-sm ">{card.title}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};*/
}
