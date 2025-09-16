import logo from "../../assets/logo.png";
import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";
import { logout } from "../../Firebase";

export const Navbar = () => {
  return (
    <div className="w-full px-[6%] py-5 flex justify-between fixed text-sm text-[#e5e5e5] bg-black z-10">
      {/* Left Section */}
      <div className="flex items-center gap-12">
        <img src={logo} alt="logo" className="w-[90px]" />
        <ul className="flex list-none gap-5">
          <li className="cursor-pointer hover:text-white">Home</li>
          <li className="cursor-pointer hover:text-white">Tv Shows</li>
          <li className="cursor-pointer hover:text-white">Movies</li>
          <li className="cursor-pointer hover:text-white">New & Popular</li>
          <li className="cursor-pointer hover:text-white">My List</li>
          <li className="cursor-pointer hover:text-white">
            Browse by Language
          </li>
        </ul>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">
        <img src={search_icon} alt="search" className="w-5 cursor-pointer" />
        <p className="cursor-pointer hover:text-white">Children</p>
        <img src={bell_icon} alt="bell" className="w-5 cursor-pointer" />

        {/* Profile Dropdown */}
        <div className="relative flex items-center gap-2 cursor-pointer group">
          <img src={profile_img} alt="profile" className="w-10 rounded-md" />
          <img src={caret_icon} alt="caret" />

          <div className="absolute top-full right-0 bg-[#191919] py-3 px-5 rounded-sm underline hidden group-hover:block">
            <p
              className="text-xs cursor-pointer"
              onClick={() => {
                logout();
              }}
            >
              Sign Out of Netflix
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};


