import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Layers, Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


function Login() {
  const navigate=useNavigate();
  const [searchParams] = useSearchParams();
  const counterId = searchParams.get("counter");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      }, { withCredentials: true })
      console.log("Login Response:", response.data);

      setMessage(response.data.message || "Login successful!");
      navigate("/");

    } catch (error) {
      console.log("Login Error:", error);

      setMessage(
        error.response?.data?.message || "Login failed")

    }

  };

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex justify-center">
          <div className="rounded-2xl bg-blue-600 p-3 text-white">
            <Layers size={30} />
          </div>
        </div>

        <h1 className="mt-5 text-center text-2xl font-bold">
          Welcome to QueueLess
        </h1>

        <p className="mt-2 text-center text-sm text-slate-500">
          Login to manage and track your queue.
        </p>

        {counterId && (
          <p className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-blue-700">
            Please log in to continue with your selected counter.
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email address
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-slate-300 px-3">
              <Mail size={18} className="text-slate-400" />

              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full py-3 text-sm outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Password
            </label>

            <div className="flex items-center gap-3 rounded-lg border border-slate-300 px-3">
              <Lock size={18} className="text-slate-400" />

              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full py-3 text-sm outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Login
          </button>

          {message && (
            <p role="status" className="text-sm text-blue-700">
              {message}
            </p>
          )}
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          New student?{" "}
          <Link
            to="/signup"
            className="font-semibold text-blue-600 hover:text-blue-700"
          >
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;