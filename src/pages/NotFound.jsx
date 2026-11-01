import { Link } from "react-router-dom";
import { SearchX } from "lucide-react";

function NotFound() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
      <SearchX size={56} className="text-slate-400" />

      <h1 className="mt-5 text-3xl font-bold text-slate-900">
        404 — Page Not Found
      </h1>

      <p className="mt-3 text-slate-500">
        The page you are looking for doesn't exist.
      </p>

      <Link
        to="/"
        className="mt-6 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;