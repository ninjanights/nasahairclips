import { useNavigate, useParams } from "react-router-dom";

import React, { useState } from "react";

function FullScrImgPage() {
  const { encodedUrl } = useParams();
  const navigate = useNavigate();
  const imageUrl = decodeURIComponent(encodedUrl);

  return (
    <div
      style={{
        background: "black",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <button
        style={{
          position: "absolute",
          top: "16px",
          right: "16px",
          background: "black",
          color: "white",
          border: "none",
          fontSize: "20px",
          padding: "4px 8px",
          cursor: "pointer",
          borderRadius: "4px",
        }}
        onClick={() => navigate(-1)}
      >
        ✕
      </button>

      <img
        src={imageUrl}
        style={{
          maxWidth: "92%",
          maxHeight: "92%",
          objectFit: "contain",
        }}
      />
    </div>
  );
}

export { FullScrImgPage };
