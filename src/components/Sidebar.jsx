import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Sidebar = () => {
    const isMenuOpen = useSelector((store) => store.app.isMenuOpen);

    if (!isMenuOpen) return null;

    return (
        <>
            {/* MOBILE OVERLAY */}
            <div className="fixed inset-0 bg-black/40 z-40 md:hidden"></div>

            {/* SIDEBAR */}
            <div
                className="
          fixed md:static
          top-0 md:top-12
          left-0
          h-full md:h-auto
          w-64 md:w-[200px]
          bg-white
          z-50
          p-2
          cursor-pointer
          overflow-y-auto
        "
            >
                {/* SECTION 1 */}
                <div className="p-4 border-b">
                    <ul>
                        <li className="m-2">
                            <Link to="/">🏠 Home</Link>
                        </li>
                        <li className="m-2">📸 Shorts</li>
                        <li className="m-2">📑 Subscriptions</li>
                        <li className="m-2">🤳 You</li>
                        <li className="m-2">🎓 History</li>
                    </ul>
                </div>

                {/* SECTION 2 */}
                <div className="border-b p-4">
                    <h1 className="font-bold">Explore</h1>
                    <ul className="mx-4 mt-2 space-y-1">
                        <li>Trending</li>
                        <li>Shopping</li>
                        <li>Music</li>
                        <li>Movies</li>
                        <li>Live</li>
                        <li>Gaming</li>
                        <li>News</li>
                        <li>Sports</li>
                    </ul>
                </div>

                {/* SECTION 3 */}
                <div className="border-b p-4 mt-4">
                    <h1 className="font-bold">Explore</h1>
                    <ul className="mt-2 space-y-1">
                        <li>Trending</li>
                        <li>Shopping</li>
                        <li>Music</li>
                        <li>Movies</li>
                        <li>Live</li>
                        <li>Gaming</li>
                        <li>News</li>
                        <li>Sports</li>
                    </ul>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
