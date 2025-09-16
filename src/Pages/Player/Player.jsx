import { useEffect, useState } from "react";
import { IoMdArrowRoundBack } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";

export const Player = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: "",
  });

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
      `https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`,
      options
    )
      .then((res) => res.json())
      .then((res) => setApiData(res.results[1]))
      .catch((err) => console.error(err));
  }, [id]);

  return (
    <div className="relative flex flex-col items-center justify-center h-screen">
      {/* Back Button */}
      <IoMdArrowRoundBack
        onClick={() => navigate(-1)}
        className="absolute top-5 left-5 w-12 h-12 cursor-pointer text-black"
      />

      {/* YouTube iframe */}
      <iframe
        width="90%"
        height="90%"
        src={`https://www.youtube.com/embed/${apiData.key}`}
        title="trailer"
        frameBorder="0"
        className="rounded-xl"
        allowFullScreen
      ></iframe>

      {/* Player Info */}
      <div className="flex justify-between items-center w-[90%] mt-4 text-black">
        <p>{apiData.published_at?.slice(0, 10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>
    </div>
  );
};
