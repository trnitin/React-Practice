// GreetingForm.jsx
import React, { useState } from "react";

const GreetingForm = () => {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="name">Enter Name:</label>
      <input
        id="name"
        placeholder="Your name"
        data-testid="inputs"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Submit</button>
      {submitted && <p>Hello, {name}!</p>}
    </form>
  );
};

export default GreetingForm;
