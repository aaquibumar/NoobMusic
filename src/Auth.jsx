
import { useState } from "react";
import { Music2, Mail, Lock, User, Headphones } from "lucide-react";
import { supabase } from "./lib/supabase";
import "./Auth.css";

export default function Auth() {
  const [mode, setMode] = useState("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      if (mode === "signup") {
        const { data, error: signupError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: name.trim(),
            },
          },
        });

        if (signupError) throw signupError;

        if (data.session) {
          setMessage("Your account has been created. Welcome to NoobMusic!");
        } else {
          setMessage(
            "Account created! Check your email and click the confirmation link before signing in."
          );
        }
      } else {
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (loginError) throw loginError;
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-brand-icon">
            <Music2 size={25} />
          </div>
          <span>Noob<span>Music</span></span>
        </div>

        <div className="auth-heading">
          <div className="auth-headphone-icon">
            <Headphones size={27} />
          </div>

          <p className="auth-eyebrow">YOUR MUSIC. YOUR WORLD.</p>
          <h1>{mode === "signup" ? "Join the music." : "Welcome back."}</h1>
          <p>
            {mode === "signup"
              ? "Create your account and make every moment sound better."
              : "Sign in and get back to your music."}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "signup" && (
            <label className="auth-field">
              <span>Your name</span>
              <div className="auth-input-wrap">
                <User size={18} />
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
            </label>
          )}

          <label className="auth-field">
            <span>Email address</span>
            <div className="auth-input-wrap">
              <Mail size={18} />
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                required
              />
            </div>
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className="auth-input-wrap">
              <Lock size={18} />
              <input
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete={mode === "signup" ? "new-password" : "current-password"}
                minLength={6}
                required
              />
            </div>
          </label>

          {error && <p className="auth-error">{error}</p>}
          {message && <p className="auth-message">{message}</p>}

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "signup"
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <p className="auth-switch">
          {mode === "signup"
            ? "Already have an account?"
            : "New to NoobMusic?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "signup" ? "login" : "signup");
              setMessage("");
              setError("");
            }}
          >
            {mode === "signup" ? "Sign in" : "Create account"}
          </button>
        </p>

        <p className="auth-footer">Your music. Your way.</p>
      </div>
    </main>
  );
}
