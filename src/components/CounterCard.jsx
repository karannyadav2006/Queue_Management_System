
import { useNavigate } from "react-router-dom";
import {
  Wallet,
  GraduationCap,
  Fingerprint,
  FileText,
  Users,
  ArrowRight,
} from "lucide-react";

const icons = {
  wallet: Wallet,
  graduation: GraduationCap,
  fingerprint: Fingerprint,
  file: FileText,
};

export default function CounterCard({ counter }) {
  const navigate = useNavigate();
  const Icon = icons[counter.icon] || FileText;
  const isOpen = counter.status === "Open";

  function handleGetToken() {
    navigate(`/login?counter=${counter.id}`);
  }

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-100 bg-white p-5 shadow-[0_5px_22px_rgba(15,23,42,0.05)] transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <div
          className={`flex h-[70px] w-[70px] items-center justify-center rounded-2xl ${counter.iconBg}`}
        >
          <Icon size={34} strokeWidth={2} className={counter.iconColor} />
        </div>

        <span
          className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold ${
            isOpen
              ? "bg-green-50 text-green-700"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isOpen ? "bg-green-600" : "bg-amber-500"
            }`}
          />
          {counter.status}
        </span>
      </div>

      <h2 className="mt-4 text-xl font-bold leading-snug tracking-tight text-slate-900">
        {counter.name}
      </h2>

      <p className="mt-2 min-h-[48px] text-base leading-6 text-slate-500">
        {counter.description}
      </p>

      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <Users size={20} strokeWidth={2.5} />
          Currently waiting
        </div>

        <p className="mt-1 pl-9 text-xl font-bold text-slate-900">
          {counter.waiting} students
        </p>
      </div>

      <button
        type="button"
        onClick={handleGetToken}
        disabled={!isOpen}
        className="mt-4 flex w-full items-center justify-center gap-3 rounded-lg bg-blue-600 px-4 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Get Token
        <ArrowRight size={19} />
      </button>
    </article>
  );
}
