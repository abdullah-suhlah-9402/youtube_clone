import { useEffect, useState } from "react";
import burger from "../assets/burger-bar.png";
import youtube from "../assets/Logo_of_YouTube_(2015-2017).svg.png";
import search from "../assets/search.jpg";
import signin from "../assets/signin.jpg";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { YOUTUBE_SEARCH_API } from "../utils/constants";

const Header = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const dispatch = useDispatch();

    useEffect(() => {
        if (!searchQuery.trim()) {
            setSuggestions([]);
            return;
        }

        const timer = setTimeout(() => {
            getSearchQuery();
        }, 200);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const getSearchQuery = async () => {
        const data = await fetch(YOUTUBE_SEARCH_API + searchQuery);
        const json = await data.json();
        setSuggestions(json[1] || []);
    };

    return (
        <div className="flex px-2 sm:px-4 py-3 justify-between items-center sticky top-0 bg-white z-30">

            {/* Left */}
            <div className="flex items-center gap-3">
                <img
                    onClick={() => dispatch(toggleMenu())}
                    className="h-6 sm:h-8 cursor-pointer"
                    src={burger}
                    alt="burger"
                />
                <img className="h-6 sm:h-8" src={youtube} alt="youtube" />
            </div>

            {/* Search */}
            <div className="relative flex-1 max-w-[500px] mx-2">
                <div className="flex border border-gray-400 rounded-full overflow-hidden">
                    <input
                        className="flex-1 px-4 outline-none"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search"
                        onFocus={() => setShowSuggestions(true)}
                    />
                    <button className="px-4">
                        <img className="h-6 w-6" src={search} alt="search" />
                    </button>
                </div>

                {/* Suggestions */}
                {showSuggestions && suggestions.length > 0 && (
                    <ul
                        className="absolute left-0 right-0 bg-white shadow-lg rounded-lg mt-2 z-50"
                        onMouseDown={() => setShowSuggestions(true)}
                    >
                        {suggestions.map((s, i) => (
                            <li
                                key={i}
                                className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            >
                                🔍 {s}
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            {/* Right */}
            <div>
                <img
                    className="h-8 w-8 sm:h-10 sm:w-10 rounded-full border object-cover"
                    src={signin}
                    alt="sign-in"
                />
            </div>
        </div>
    );
};

export default Header;
