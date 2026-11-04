import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";

import {
  Menu,
  Users,
  GraduationCap,
  Building2,
  Ticket,
  Clock,
  RefreshCw,
} from "lucide-react";

import AdminSidebar from "../components/admin/AdminSidebar";

const AdminDashboard = () => {
  const userData = useSelector(
    (state) => state.user.userData
  );

  const [activeTab, setActiveTab] = useState("Overview");
  const [open, setOpen] = useState(false);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const getDashboardStats = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:5000/api/admin/dashboard-stats",
        { withCredentials: true }
      );

      setStats(response.data.stats);
    } catch (error) {
      console.log(
        error.response?.data?.message || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getDashboardStats();
  }, []);

  const statCards = [
    {
      title: "Total Students",
      value: stats?.totalStudents ?? 0,
      icon: GraduationCap,
      color: "blue",
      description: "Registered students",
    },
    {
      title: "Total Staff",
      value: stats?.totalStaff ?? 0,
      icon: Users,
      color: "violet",
      description: "Active staff accounts",
    },
    {
      title: "Total Counters",
      value: stats?.totalCounters ?? 0,
      icon: Building2,
      color: "orange",
      description: "Campus service counters",
    },
    {
      title: "Today's Tokens",
      value: stats?.todayTokens ?? 0,
      icon: Ticket,
      color: "emerald",
      description: "Generated today",
    },
  ];

  const colorClasses = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    orange: "bg-orange-50 text-orange-600",
    emerald: "bg-emerald-50 text-emerald-600",
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        open={open}
        setOpen={setOpen}
      />

      <main className="min-w-0 flex-1">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(true)}
              className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={23} />
            </button>

            <div>
              <h2 className="text-lg font-bold text-slate-800">
                {activeTab}
              </h2>
              <p className="hidden text-xs text-slate-500 sm:block">
                QueueLess / {activeTab}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {userData?.name || "Admin"}
              </p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
              {userData?.name?.charAt(0)?.toUpperCase() || "A"}
            </div>
          </div>
        </header>

        <div className="p-5 md:p-8">
          {activeTab === "Overview" && (
            <>
              {/* Welcome Section */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 md:text-3xl">
                    Welcome back, {userData?.name || "Admin"}!
                  </h1>

                  <p className="mt-2 text-sm text-slate-500">
                    Here's what's happening with your campus queues today.
                  </p>
                </div>

                <button
                  onClick={getDashboardStats}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
                >
                  <RefreshCw size={16} />
                  Refresh
                </button>
              </div>

              {/* Statistics Cards */}
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map((card) => {
                  const Icon = card.icon;

                  return (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-xl ${colorClasses[card.color]}`}
                        >
                          <Icon size={23} />
                        </div>
                      </div>

                      <p className="mt-5 text-sm font-medium text-slate-500">
                        {card.title}
                      </p>

                      <h3 className="mt-1 text-3xl font-bold text-slate-900">
                        {loading ? "..." : card.value}
                      </h3>

                      <p className="mt-2 text-xs text-slate-400">
                        {card.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Queue Overview */}
              <div className="mt-8">
                <h2 className="mb-5 text-xl font-bold text-slate-800">
                  Live Queue Overview
                </h2>

                <div className="grid gap-5 md:grid-cols-2">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                        <Clock size={23} />
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">
                          Waiting Tokens
                        </p>
                        <h3 className="text-2xl font-bold text-slate-900">
                          {loading ? "..." : stats?.waitingTokens ?? 0}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                        <Ticket size={23} />
                      </div>

                      <div>
                        <p className="text-sm text-slate-500">
                          Currently Serving
                        </p>
                        <h3 className="text-2xl font-bold text-slate-900">
                          {loading ? "..." : stats?.servingTokens ?? 0}
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab !== "Overview" && (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <h2 className="text-xl font-bold text-slate-800">
                {activeTab}
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                This section will be connected next.
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;