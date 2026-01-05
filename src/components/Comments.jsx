import React from "react";
import signin from "../assets/signin.jpg";

const Comments = () => {
    const commentsData = [
        {
            name: "akbar",
            text: "lorem ipsum",
            replies: [
                {
                    name: "akbar",
                    text: "lorem ipsum",
                    replies: [],
                },
            ],
        },
        {
            name: "akbar",
            text: "lorem ipsum",
            replies: [
                {
                    name: "akbar",
                    text: "lorem ipsum",
                    replies: [],
                },
            ],
        },
        {
            name: "akbar",
            text: "lorem ipsum",
            replies: [
                {
                    name: "akbar",
                    text: "lorem ipsum",
                    replies: [
                        {
                            name: "akbar",
                            text: "lorem ipsum",
                            replies: [],
                        },
                    ],
                },
            ],
        },
    ];

    const Comment = ({ data }) => {
        const { name, text } = data;

        return (
            <div className="flex gap-3 p-2 rounded-lg hover:bg-gray-100">
                <img
                    className="h-8 w-8 sm:h-10 sm:w-10 rounded-full shrink-0"
                    src={signin}
                    alt="user"
                />
                <div>
                    <p className="text-sm sm:text-base font-semibold">{name}</p>
                    <p className="text-sm text-gray-700 break-word">{text}</p>
                </div>
            </div>
        );
    };

    const CommentsList = ({ comments }) => {
        return comments.map((comment, index) => (
            <div key={index} className="mt-2">
                <Comment data={comment} />

                {comment.replies.length > 0 && (
                    <div className="pl-4 sm:pl-8 border-l border-gray-300 ml-2">
                        <CommentsList comments={comment.replies} />
                    </div>
                )}
            </div>
        ));
    };

    return (
        <div className="m-2 sm:m-4 p-2">
            <h1 className="font-bold text-lg sm:text-2xl mb-2">
                Comments
            </h1>

            <CommentsList comments={commentsData} />
        </div>
    );
};

export default Comments;
