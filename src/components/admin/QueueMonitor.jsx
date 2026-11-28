import { useEffect, useState } from "react";
import axios from "axios";

import {
  RefreshCw,
  Clock,
  Ticket,
  CheckCircle,
  SkipForward,
  Search,
  Users,
} from "lucide-react";

const API = "http://localhost:5000/api/admin/queue-monitor";

const QueueMonitor = () => {
  const [data, setData] = useState({
    stats: {
      waitingTokens: 0,
      servingTokens: 0,
      completedTokens: 0,
      skippedTokens: 0,
    },
    activeTokens: [],
    recentHistory: [],
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("Active Queue");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  const getQueueData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(API, {
        withCredentials: true,
      });

      setData(response.data);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to load queue data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getQueueData();
  }, []);

  const statsCards = [
    {
      title: "Waiting",
      value: data.stats.waitingTokens,
      icon: Clock,
      color: "amber",
    },
    {
      title: "Serving",
      value: data.stats.servingTokens,
      icon: Ticket,
      color: "blue",
    },
    {
      title: "Completed Today",
      value: data.stats.completedTokens,
      icon: CheckCircle,
      color: "emerald",
    },
    {
      title: "Skipped Today",
      value: data.stats.skippedTokens,
      icon: SkipForward,
      color: "rose",
    },
  ];

  const colorClasses = {
    amber: "bg-amber-50 text-amber-600",
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600",
  };

  const tokens =
    activeTab === "Active Queue"
      ? data.activeTokens
      : data.recentHistory;

  const filteredTokens = tokens.filter((token) => {
    const matchesStatus =
      filter === "All" || token.status === filter;

    const searchText = search.toLowerCase();

    const matchesSearch =
      token.tokenNumber.toLowerCase().includes(searchText) ||
      token.user?.name?.toLowerCase().includes(searchText) ||
      token.counter?.name?.toLowerCase().includes(searchText);

    return matchesStatus && matchesSearch;
  });

  const getStatusStyle = (status) => {
    const styles = {
      Waiting: "bg-amber-50 text-amber-700",
      Serving: "bg-blue-50 text-blue-700",
      Completed: "bg-emerald-50 text-emerald-700",
      Skipped: "bg-rose-50 text-rose-700",
    };

    return styles[status] || "bg-slate-100 text-slate-600";
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div>
      {/* Heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Queue Monitor
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Monitor student queues across all campus counters.
          </p>
        </div>

        <button
          onClick={getQueueData}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="mb-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statsCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`rounded-xl p-3 ${colorClasses[card.color]}`}
                >
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {card.title}
              </p>

              <h2 className="mt-1 text-3xl font-bold text-slate-900">
                {loading ? "..." : card.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Queue Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-800">
              Queue Activity
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              View active tokens and today's completed history.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => {
                setActiveTab("Active Queue");
                setFilter("All");
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                activeTab === "Active Queue"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Active Queue
            </button>

            <button
              onClick={() => {
                setActiveTab("Recent History");
                setFilter("All");
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${
                activeTab === "Recent History"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Recent History
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-wrap items-center gap-3 border-b border-slate-100 p-5">
          <div className="relative min-w-48 flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search token, student or counter..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>

            {activeTab === "Active Queue" ? (
              <>
                <option value="Waiting">Waiting</option>
                <option value="Serving">Serving</option>
              </>
            ) : (
              <>
                <option value="Completed">Completed</option>
                <option value="Skipped">Skipped</option>
              </>
            )}
          </select>
        </div>

        {/* Table */}
        {loading ? (
          <div className="p-12 text-center text-slate-500">
            Loading queue activity...
          </div>
        ) : filteredTokens.length === 0 ? (
          <div className="p-12 text-center">
            <Users
              size={40}
              className="mx-auto mb-3 text-slate-300"
            />

            <p className="font-semibold text-slate-700">
              No queue records found
            </p>

            <p className="mt-1 text-sm text-slate-500">
              There are no records matching your selection.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Token</th>
                  <th className="px-6 py-4">Student</th>
                  <th className="px-6 py-4">Counter</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Generated At</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredTokens.map((token) => (
                  <tr
                    key={token._id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-700">
                        {token.tokenNumber}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {token.user?.name || "Unknown"}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {token.user?.email || "-"}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm font-medium text-slate-700">
                      {token.counter?.name || "Unknown Counter"}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                          token.status
                        )}`}
                      >
                        {token.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-500">
                      {formatDate(token.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default QueueMonitor;