import signin from "../assets/signin.jpg";

const ChatMessage = ({ name, message }) => {
    return (
        <div className="flex items-start gap-2 sm:gap-3 w-full">

            {/* Avatar */}
            <img
                className="h-8 w-8 sm:h-10 sm:w-10 rounded-full shrink-0"
                src={signin}
                alt="user"
            />

            {/* Message Content */}
            <div className="flex flex-col max-w-[80%] sm:max-w-[70%]">
                <span className="text-xs sm:text-sm font-semibold text-gray-700">
                    {name}
                </span>

                <p className="bg-amber-100 px-3 py-1 rounded-lg text-sm sm:text-base break-word">
                    {message}
                </p>
            </div>
        </div>
    );
};

export default ChatMessage;
