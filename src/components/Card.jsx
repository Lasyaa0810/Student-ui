import React from "react";

export default function Card({ title, children }) {
  return (
    <div
      style={{
        backgroundColor: "#f0f0f0",
        padding: "10px",
        marginTop: "20px"
      }}
    >
      <h3>{title}</h3>
      {children}
    </div>
  );
}
