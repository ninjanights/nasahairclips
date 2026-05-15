function getYoutubeVideoId(url) {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.hostname.includes("youtu.be")) {
      return parsedUrl.pathname.split("/").filter(Boolean)[0] || null;
    }

    if (parsedUrl.hostname.includes("youtube.com")) {
      return (
        parsedUrl.searchParams.get("v") ||
        parsedUrl.pathname.split("/").filter(Boolean).pop() ||
        null
      );
    }
  } catch {
    return null;
  }

  return null;
}

function getMediaThumbnail(item) {
  if (!item) return "";
  if (item.thumbnail_url) return item.thumbnail_url;
  if (item.media_type !== "video") return item.url || "";

  const youtubeId = getYoutubeVideoId(item.url);
  return youtubeId ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg` : "";
}

export { getMediaThumbnail };
