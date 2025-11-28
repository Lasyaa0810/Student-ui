import React from "react";

export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: "blue",
        color: "white",
        padding: "8px 12px",
        border: "none",
        cursor: "pointer",
        marginRight: "8px"
      }}
    >
      {text}
    </button>
  );
}
