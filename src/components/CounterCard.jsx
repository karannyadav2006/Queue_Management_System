
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import {
  Wallet,
  GraduationCap,
  Fingerprint,
  FileText,
  ArrowRight,
  Clock,
} from "lucide-react";

// Counter name ke according icon aur colors
const counterStyles = {
  "Fee Counter": {
    icon: Wallet,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },

  "Scholarship Section": {
    icon: GraduationCap,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
  },

  "Biometric Counter": {
    icon: Fingerprint,
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },

  "Degree & Forms ": {
    icon: FileText,
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
};

export default function CounterCard({ counter }) {
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  // Counter ke name se matching style find karna
  const style = counterStyles[counter.name] || {
    icon: FileText,
    iconBg: "bg-slate-100",
    iconColor: "text-slate-600",
  };

  const Icon = style.icon;

  // Status check karna
  const isOpen = counter.status?.toLowerCase() === "open";

  // Get Token button click

  const handleGetToken = async () => {
    if (loading) return;

    try {
      setLoading(true);

      const { data } = await axios.post(
        `http://localhost:5000/api/tokens/${counter._id}`,
        {},
        {
          withCredentials: true,
        }
      );

      alert(`Your Token: ${data.token.tokenNumber}`);

    } catch (error) {
      alert(
        error.response?.data?.message || "Token generation failed"
      );
    } finally {
      setLoading(false);
    }
  };
  // function handleGetToken() {
  //   if (!isOpen) return;

  //   // MongoDB counter ki ID login page par bhejna
  //   navigate(`/login?counter=${counter._id}`);
  // }

  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Top section */}
      <div className="mb-5 flex items-start justify-between">

        {/* Icon */}
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-xl ${style.iconBg}`}
        >
          <Icon size={28} className={style.iconColor} />
        </div>

        {/* Status */}
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            isOpen
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {isOpen ? "● Open" : "● Closed"}
        </span>
      </div>

      {/* Counter details */}
      <div className="flex-1">

        <h3 className="mb-2 text-xl font-bold text-slate-800">
          {counter.name}
        </h3>

        <p className="min-h-12 text-sm leading-6 text-slate-500">
          {counter.description}
        </p>

      </div>

      {/* Waiting information */}
      <div className="my-5 flex items-center gap-2 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <Clock size={17} />
        <span>Queue information coming soon</span>
      </div>

      {/* Get Token button */}
      <button
        onClick={handleGetToken}
        disabled={!isOpen || loading}
        className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-semibold transition-all ${
          isOpen
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "cursor-not-allowed bg-slate-200 text-slate-400"
        }`}
      >
        {loading ? "Generating..." : "Get Token"}
        <ArrowRight size={18} />
      </button>

    </article>
  );
}
