const VideoCards = ({ info }) => {
    const { snippet, statistics } = info;
    const { channelTitle, title, thumbnails, publishedAt } = snippet;

    return (
        <div className="rounded-2xl hover:bg-gray-100 w-full p-2 cursor-pointer">

            <div className="w-full aspect-video rounded-xl overflow-hidden">
                <img
                    className="w-full h-full object-cover"
                    src={thumbnails.medium.url}
                    alt="video thumbnail"
                />
            </div>

            <h3 className="text-sm font-bold mt-2 line-clamp-2">
                {title}
            </h3>

            <p className="text-gray-600 text-sm font-medium mt-1">
                {channelTitle}
            </p>

            <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{Math.floor(statistics.viewCount / 1000000)}M views</span>
                <span>• {publishedAt.split("T")[0]}</span>
            </div>
        </div>
    );
};


export const RedBorderVideoCard = ({ info }) => (
    <div className="border-2 border-red-500 rounded-2xl w-full">
        <VideoCards info={info} />
    </div>
);
export default VideoCards;