import { useState } from "react";
import { login, register } from "../api/auth.api";
import type { User } from "../types/auth";

type AuthFormProps = {
  onAuthSuccess: (user: User) => void;
};

const AuthForm = ({ onAuthSuccess }: AuthFormProps) => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    try {
      const result =
        mode === "register"
          ? await register({
              name,
              email,
              password,
            })
          : await login({
              email,
              password,
            });

      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      onAuthSuccess(result.user);
    } catch (error) {
      console.log(error);
      alert("Authentication failed");
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>TaskFlow</h1>

        <h2>{mode === "login" ? "Login" : "Register"}</h2>

        {mode === "register" && (
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <button type="submit">
          {mode === "login" ? "Login" : "Create Account"}
        </button>

        <p>
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            type="button"
            className="link-btn"
            onClick={() =>
              setMode(mode === "login" ? "register" : "login")
            }
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </form>
    </main>
  );
};

export default AuthForm;