import React, { useState } from "react";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Button from "./components/Button";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <div>
      <div style={{ padding: "10px", backgroundColor: "#eee" }}>
        <Button text="Home" onClick={() => setPage("home")} />
        <Button text="Profile" onClick={() => setPage("profile")} />
      </div>

      {page === "home" ? <Home /> : <Profile />}
    </div>
  );
}
