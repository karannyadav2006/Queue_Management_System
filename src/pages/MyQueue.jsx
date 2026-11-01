import { Link } from "react-router-dom";
import {
  Ticket,
  Clock,
  Users,
  ArrowLeft,
  Info,
} from "lucide-react";

function MyQueue() {
  const hasActiveToken = false;

  if (!hasActiveToken) {
    return (
      <main className="mx-auto flex min-h-[65vh] max-w-3xl items-center justify-center px-4 py-12">
        <div className="w-full rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <Ticket size={32} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            No Active Queue
          </h1>

          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
            You haven't joined any queue yet. Select a counter
            to get your token and track your turn.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <ArrowLeft size={17} />
            Explore Counters
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold">My Queue</h1>

      <div className="mt-6 rounded-2xl border bg-white p-6">
        <p className="text-sm text-slate-500">Fee Counter</p>

        <h2 className="mt-2 text-4xl font-bold text-blue-600">
          F-024
        </h2>

        <p className="mt-2 text-sm text-green-700">
          Waiting for your turn
        </p>

        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-slate-50 p-4">
            <Users className="text-blue-600" />
            <p className="mt-3 text-sm text-slate-500">
              Students ahead
            </p>
            <p className="text-2xl font-bold">7</p>
          </div>

          <div className="rounded-xl bg-slate-50 p-4">
            <Clock className="text-blue-600" />
            <p className="mt-3 text-sm text-slate-500">
              Estimated wait
            </p>
            <p className="text-2xl font-bold">21 min</p>
          </div>
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl bg-blue-50 p-4 text-sm text-blue-800">
          <Info size={19} className="shrink-0" />
          <p>
            Your queue information will update when the counter
            calls the next token.
          </p>
        </div>
      </div>
    </main>
  );
}

export default MyQueue;