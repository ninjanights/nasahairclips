const PUBLIC_ASSET_BASE = import.meta.env.BASE_URL || "/";

export const publicAsset = (fileName) =>
  `${PUBLIC_ASSET_BASE}${fileName.replace(/^\/+/, "")}`;
