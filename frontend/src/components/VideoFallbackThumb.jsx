import { Film } from "lucide-react";

function VideoFallbackThumb() {
  return (
    <div className="missingVideoThumb" aria-label="Video thumbnail unavailable">
      <Film className="missingVideoIcon" />
    </div>
  );
}

export { VideoFallbackThumb };
