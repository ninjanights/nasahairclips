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

function getVideoFileType(url = "") {
  try {
    const path = new URL(url).pathname.toLowerCase();
    const extension = path.split(".").pop();
    const videoTypes = {
      mp4: "video/mp4",
      webm: "video/webm",
      ogg: "video/ogg",
      ogv: "video/ogg",
      mov: "video/quicktime",
    };

    return videoTypes[extension] || "";
  } catch {
    return "";
  }
}

function getEmbeddableVideoUrl(url) {
  if (!url) return "";

  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, "");

    if (hostname === "youtube.com" || hostname === "m.youtube.com") {
      const videoId =
        parsedUrl.searchParams.get("v") ||
        (parsedUrl.pathname.includes("/embed/")
          ? parsedUrl.pathname.split("/embed/")[1]?.split("/")[0]
          : "");

      return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : "";
    }

    if (hostname === "youtu.be") {
      const videoId = parsedUrl.pathname.split("/").filter(Boolean)[0];
      return videoId ? `https://www.youtube-nocookie.com/embed/${videoId}` : "";
    }

    if (
      hostname === "youtube-nocookie.com" ||
      hostname === "player.vimeo.com"
    ) {
      return url;
    }
  } catch {
    return "";
  }

  return "";
}

function isUsableThumbnail(url) {
  if (!url) return false;

  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.replace(/^www\./, "");
    const path = parsedUrl.pathname.toLowerCase();

    if (hostname === "img.youtube.com") return false;

    return /\.(avif|gif|jpe?g|png|webp)$/.test(path);
  } catch {
    return false;
  }
}

function getMediaThumbnail(item) {
  if (!item) return "";
  if (item.media_type !== "video") return item.url || "";
  if (isUsableThumbnail(item.thumbnail_url)) return item.thumbnail_url;

  return "";
}

export { getEmbeddableVideoUrl, getMediaThumbnail, getVideoFileType };
