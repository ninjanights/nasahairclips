import { FileQuestion, Film } from "lucide-react";

function VideoFallbackThumb({ type = "video", label }) {
  const isUnknown = type === "unknown" || type === "other";
  const Icon = isUnknown ? FileQuestion : Film;
  const fallbackLabel =
    label || (isUnknown ? "Unknown media unavailable" : "Video thumbnail unavailable");

  return (
    <div className="missingVideoThumb" aria-label={fallbackLabel}>
      <Icon className="missingVideoIcon" />
    </div>
  );
}

export { VideoFallbackThumb };
