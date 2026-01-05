import { useEffect, useState } from "react";
import ChatMessage from "./ChatMessage";
import { useDispatch, useSelector } from "react-redux";
import { addMessage } from "../utils/ChatSlice";
import { generateRandomName } from "../utils/helper";

const LiveChat = () => {
    const [liveMessage, setLiveMessage] = useState("");
    const dispatch = useDispatch();

    const chatMessage = useSelector((store) => store.chat.messages);

    useEffect(() => {
        const i = setInterval(() => {
            dispatch(
                addMessage({
                    name: generateRandomName(),
                    message: generateRandomName(),
                })
            );
        }, 2000);

        return () => clearInterval(i);
    }, [dispatch]);

    return (
        <>
            {/* CHAT BOX */}
            <div className="p-4 mr-4 border border-gray-100 w-full h-[450px] rounded overflow-y-auto flex flex-col-reverse gap-2">
                {[...chatMessage].reverse().map((c, index) => (
                    <ChatMessage
                        key={index}
                        name={c.name}
                        message={c.message}
                    />
                ))}
            </div>

            {/* INPUT */}
            <form
                className="flex justify-evenly mb-2"
                onSubmit={(e) => {
                    e.preventDefault();
                    if (!liveMessage.trim()) return;

                    dispatch(
                        addMessage({
                            name: "Anurag",
                            message: liveMessage,
                        })
                    );
                    setLiveMessage("");
                }}
            >
                <input
                    className="bg-gray-50 h-10 w-70 rounded-md mt-2 border-2 px-2"
                    value={liveMessage}
                    onChange={(e) => setLiveMessage(e.target.value)}
                />
                <button className="bg-gray-600 h-10 w-20 mt-2 text-white font-bold rounded-md hover:bg-gray-500">
                    Send
                </button>
            </form>
        </>
    );
};

export default LiveChat;
