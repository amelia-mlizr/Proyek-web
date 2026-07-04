const YOUTUBE_API_KEY = "AIzaSyAkbqaIZQSaIdFzs7gwi_1a-ZVSSP_OXV8";

async function searchYoutubeVideo(keyword) {
  try {
    const url =
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&q=${encodeURIComponent(keyword)}&key=${YOUTUBE_API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    if (data.items && data.items.length > 0) {
      return data.items[0].id.videoId;
    }

    return null;
  } catch (err) {
    console.error(err);
    return null;
  }
}