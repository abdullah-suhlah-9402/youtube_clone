import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";
import React from "react";

const Body = () => {
    return (
        <div className="flex bg-white w-full">
            <Sidebar />
            <div className="flex-1 w-full">
                <Outlet />
            </div>
        </div>

    );
};

export default Body;
