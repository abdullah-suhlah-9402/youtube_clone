import React from "react";

const button = [
    "All",
    "Music",
    "90's music",
    "Bollywood",
    "Cricket",
    "Live",
    "Gaming",
    "News",
    "Movies",
    "Comedy",
    "Cooking",
];

const ButtonList = () => {
    return (
        <div className="sticky top-16 z-20 bg-white">
            <ul className="
        flex 
        gap-2 
        px-2 
        py-2
        overflow-x-auto 
        whitespace-nowrap
        scrollbar-hide
      ">
                {button.map((item) => (
                    <li
                        key={item}
                        className="
              px-4 
              py-1 
              rounded-full 
              bg-gray-100 
              hover:bg-gray-200 
              text-sm 
              cursor-pointer 
              shrink-0
            "
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default ButtonList;
