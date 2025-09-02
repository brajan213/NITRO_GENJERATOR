import React, { useState } from "react";

const CORRECT_PASSWORD = "freenitro";

export default function PasswordGate({ children }) {
  const [input, setInput] = useState("");
  const [authenticated, setAuthenticated] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input === CORRECT_PASSWORD) {
      setAuthenticated(true);
    } else {
      window.location.href = "https://google.com";
    }
  };

  const handleNoPassword = () => {
    window.location.href = "https://google.com";
  };

  if (authenticated) {
    return <>{children}</>;
  }

  return (
    <div style={{ textAlign: "center", marginTop: 80 }}>
      <form onSubmit={handleSubmit}>
        <label>
          Podaj hasło aby skorzystać:
          <br />
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{ margin: 10, padding: 5 }}
          />
        </label>
        <br />
        <button type="submit" style={{ marginRight: 10 }}>Zatwierdź</button>
        <button type="button" onClick={handleNoPassword}>Nie znam hasła</button>
      </form>
    </div>
  );
}