import React from "react";

export default function Input({ placeholder, value, onChange }) {
  return (
    <input
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      style={{
        padding: "8px",
        border: "1px solid #ccc",
        width: "200px",
        marginTop: "10px"
      }}
    />
  );
}
