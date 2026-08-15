import { useState } from "react";
import { auth, googleProvider } from "../config/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { toast } from "sonner";

export const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignUp = async () => {
    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );

      console.log("Signup successful:", result.user.email);

      toast.success("Signup successful!", {
        description: `Welcome ${result.user.email}`,
      });
    } catch (error) {
      console.error("Signup error:", error.code, error.message);

      toast.error("Signup failed", {
        description: error.message,
      });
    }
  };

  const handleSignIn = async () => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);

      console.log("Login successful:", result.user.email);

      toast.success("Login successful!", {
        description: `Welcome ${result.user.email}`,
      });
    } catch (error) {
      console.error("Login error:", error.code, error.message);

      toast.error("Login failed", {
        description: error.message,
      });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);

      console.log("Google login successful:", result.user.email);

      toast.success("Google login successful!", {
        description: `Welcome ${result.user.displayName || result.user.email}`,
      });
    } catch (error) {
      console.error("Google sign-in error:", error.code, error.message);

      toast.error("Google login failed", {
        description: error.message,
      });
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);

      toast.success("Signed out successfully");
    } catch (error) {
      console.error("Sign-out error:", error.code, error.message);

      toast.error("Sign out failed", {
        description: error.message,
      });
    }
  };

  return (
    <>
      <input
        className="m-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-white outline-none focus:border-indigo-500"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="m-1 w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-white outline-none focus:border-indigo-500"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="flex gap-2">
        <button
          className="m-1 w-full rounded-lg bg-indigo-600 py-2 text-white hover:bg-indigo-700"
          onClick={handleSignIn}
        >
          Sign In
        </button>

        <button
          className="m-1 w-full rounded-lg bg-indigo-800 py-2 text-white hover:bg-indigo-900"
          onClick={handleGoogleSignIn}
        >
          Sign in with Google
        </button>

        <button
          className="m-1 w-full rounded-lg bg-red-600 py-2 text-white hover:bg-red-700"
          onClick={handleLogout}
        >
          Sign Out
        </button>
      </div>

      <button
        className="mt-3 w-full rounded-lg bg-green-600 py-2 text-white hover:bg-green-700"
        onClick={handleSignUp}
      >
        Create Account
      </button>
    </>
  );
};
