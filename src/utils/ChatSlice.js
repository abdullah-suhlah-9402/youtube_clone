import { createSlice } from "@reduxjs/toolkit";
import { LiveChatCount } from "./constants";

const ChatSlice = createSlice({
  name: "chat",
  initialState: {
    messages: [],
  },
  reducers: {
    addMessage: (state, action) => {
      if (state.messages.length >= LiveChatCount) {
        state.messages.pop(); // remove oldest at bottom
      }
      state.messages.unshift(action.payload); // add new at start
    },
  },
});

export const { addMessage } = ChatSlice.actions;
export default ChatSlice.reducer;
