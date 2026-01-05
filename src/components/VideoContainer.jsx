import { useState, useEffect } from "react";
import { YOUTUBE_API } from "../utils/constants";
import VideoCards, { RedBorderVideoCard } from "./VideoCards";
import { Link } from "react-router-dom";

const VideoContainer = () => {
    const [videos, setVideos] = useState([]);

    useEffect(() => {
        fetchVideos();
    }, []);

    const fetchVideos = async () => {
        const data = await fetch(YOUTUBE_API);
        const json = await data.json();
        setVideos(json.items || []);
    };

    return (
        <div
            className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        lg:grid-cols-4
        gap-4
        p-2
        sm:p-4
      "
        >
            {videos.map((video, index) => (
                <Link key={video.id} to={"/watch?v=" + video.id}>
                    {index === 1 ? (
                        <RedBorderVideoCard info={video} />
                    ) : (
                        <VideoCards info={video} />
                    )}
                </Link>
            ))}
        </div>
    );
};

export default VideoContainer;
