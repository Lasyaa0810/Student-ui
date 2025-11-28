import React from "react";
import Button from "../components/Button";
import Card from "../components/Card";

export default function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Home Page</h1>

      <Card title="Welcome">
        <p>This is the home page.</p>
        <Button text="Learn More" onClick={() => {}} />
      </Card>

      <Card title="Second Card">
        <p>Simple reusable components used here.</p>
        <Button text="Click" onClick={() => {}} />
      </Card>
    </div>
  );
}
