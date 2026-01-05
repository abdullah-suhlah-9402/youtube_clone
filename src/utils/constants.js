const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

const YOUTUBE_API =
  "https://youtube.googleapis.com/youtube/v3/videos?" +
  "part=snippet,contentDetails,statistics" +
  "&chart=mostPopular" +
  "&regionCode=IN" +
  "&maxResults=50" +
  `&key=${API_KEY}`;

export const LiveChatCount = 10;

const YOUTUBE_SEARCH_API =
  "https://en.wikipedia.org/w/api.php?action=opensearch&limit=10&origin=*&search=";

export { YOUTUBE_API, YOUTUBE_SEARCH_API };
