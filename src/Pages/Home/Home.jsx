import hero_banner from "../../assets/hero_banner.jpg";
import hero_title from "../../assets/hero_title.png";
import play_icon from "../../assets/play_icon.png";
import info_icon from "../../assets/info_icon.png";
import { TitleCards } from "../../Components/TitleCards/TitleCards";

export const Home = () => {
  return (
    <div>
      <div className="relative w-full">
        {/* Banner Image with mask gradient */}
        <img
          src={hero_banner}
          alt="hero banner"
          className="w-full [mask-image:linear-gradient(to_right,transparent,black_75%)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_75%)]"
        />

        {/* Caption Section */}
        <div className="absolute bottom-0 w-full pl-[6%]">
          <img
            src={hero_title}
            alt="hero title"
            className="w-[90%] max-w-[420px] mb-8"
          />

          <p className="max-w-[700px] text-[17px] mb-5">
            Discovering his ties to a secret ancient order a young man living in
            modern Instanbul embarks on a quest to save the city from an
            immortal enemy
          </p>

          {/* Buttons */}
          <div className="flex gap-3 mb-12">
            <button className="flex items-center gap-2 px-5 py-2 bg-white font-semibold text-[15px] rounded cursor-pointer hover:bg-white/75 transition">
              <img src={play_icon} alt="play" className="w-6" />
              <span className="text-black">Play</span>
            </button>

            <button className="flex items-center gap-2 px-5 py-2 bg-[#6d6d6eb3] text-white font-semibold text-[15px] rounded cursor-pointer hover:bg-[#6d6d6e66] transition">
              <img src={info_icon} alt="info" className="w-6" />
              More Info
            </button>
          </div>
          <TitleCards />
        </div>
      </div>
      <TitleCards title={"Blockbuster Movies"} category={"top_rated"} />
      <TitleCards title={"Only on Netflix"} category={"popular"} />
      <TitleCards title={"Upcoming"} category={"upcoming"} />
      <TitleCards title={"Top Picks for you"} category={"now_playing"} />
    </div>
  );
};

export default Home;
