import React, { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

export default function Profile() {
  const [name, setName] = useState("");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Profile Page</h1>

      <Card title="Update Your Name">
        <Input
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <Button
          text="Save"
          onClick={() => alert(`Saved: ${name}`)}
        />
      </Card>

      <Card title="Settings">
        <Button text="Logout" onClick={() => {}} />
      </Card>
    </div>
  );
}
