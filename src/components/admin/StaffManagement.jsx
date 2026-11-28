import { useEffect, useState } from "react";
import axios from "axios";

import {
  Users,
  Plus,
  Search,
  Pencil,
  X,
  RefreshCw,
  Building2,
  Mail,
  UserPlus,
} from "lucide-react";

const STAFF_API = "http://localhost:5000/api/admin/staff";
const COUNTER_API = "http://localhost:5000/api/counters";

const StaffManagement = () => {
  const [staff, setStaff] = useState([]);
  const [counters, setCounters] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editStaff, setEditStaff] = useState(null);

  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    counterId: "",
  });

  // Fetch Staff and Counters
  const getStaffData = async () => {
    try {
      setLoading(true);
      setError("");

      const [staffResponse, counterResponse] = await Promise.all([
        axios.get(STAFF_API, { withCredentials: true }),
        axios.get(COUNTER_API, { withCredentials: true }),
      ]);

      setStaff(staffResponse.data.staff);
      setCounters(counterResponse.data.counters);
    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to load staff data"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getStaffData();
  }, []);

  // Handle Form Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Open Create Staff Modal
  const openAddModal = () => {
    setEditStaff(null);

    setFormData({
      name: "",
      email: "",
      password: "",
      counterId: "",
    });

    setMessage("");
    setShowModal(true);
  };

  // Open Assign Counter Modal
  const openAssignModal = (member) => {
    setEditStaff(member);

    setFormData({
      name: member.name,
      email: member.email,
      password: "",
      counterId: member.assignedCounter?._id || "",
    });

    setMessage("");
    setShowModal(true);
  };

  // Create Staff
  const handleCreateStaff = async () => {
    try {
      setSaving(true);
      setMessage("");

      await axios.post(
        STAFF_API,
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
          counterId: formData.counterId,
        },
        { withCredentials: true }
      );

      setShowModal(false);
      await getStaffData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to create staff"
      );
    } finally {
      setSaving(false);
    }
  };

  // Assign / Change Counter
  const handleAssignCounter = async () => {
    try {
      setSaving(true);
      setMessage("");

      await axios.patch(
        `${STAFF_API}/${editStaff._id}/assign-counter`,
        {
          counterId: formData.counterId,
        },
        { withCredentials: true }
      );

      setShowModal(false);
      await getStaffData();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to assign counter"
      );
    } finally {
      setSaving(false);
    }
  };

  // Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editStaff) {
      await handleAssignCounter();
    } else {
      await handleCreateStaff();
    }
  };

  // Search Staff
  const filteredStaff = staff.filter((member) => {
    const searchText = search.toLowerCase();

    return (
      member.name.toLowerCase().includes(searchText) ||
      member.email.toLowerCase().includes(searchText) ||
      member.assignedCounter?.name?.toLowerCase().includes(searchText)
    );
  });

  const assignedCount = staff.filter(
    (member) => member.assignedCounter
  ).length;

  return (
    <div>
      {/* Heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Staff Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create staff accounts and manage their counter assignments.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={getStaffData}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw size={16} />
            Refresh
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Staff
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {/* Summary Cards */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Total Staff</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {staff.length}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <Users size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Assigned Staff</p>
              <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                {assignedCount}
              </h2>
            </div>

            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <Building2 size={25} />
            </div>
          </div>
        </div>
      </div>

      {/* Staff Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div>
            <h2 className="font-bold text-slate-800">
              All Staff Members
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              View staff details and assigned counters.
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search staff..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500">
            Loading staff members...
          </div>
        ) : filteredStaff.length === 0 ? (
          <div className="p-12 text-center">
            <Users size={40} className="mx-auto mb-3 text-slate-300" />

            <p className="font-semibold text-slate-700">
              No staff members found
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Try another search or create a new staff account.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Staff Member</th>
                  <th className="px-6 py-4">Assigned Counter</th>
                  <th className="px-6 py-4">Prefix</th>
                  <th className="px-6 py-4">Counter Status</th>
                  <th className="px-6 py-4">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredStaff.map((member) => (
                  <tr
                    key={member._id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 font-bold text-blue-600">
                          {member.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-800">
                            {member.name}
                          </p>

                          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                            <Mail size={12} />
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm font-medium text-slate-700">
                      {member.assignedCounter?.name || (
                        <span className="text-amber-600">
                          Not Assigned
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      {member.assignedCounter?.prefix ? (
                        <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-700">
                          {member.assignedCounter.prefix}
                        </span>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td className="px-6 py-4">
                      {member.assignedCounter ? (
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            member.assignedCounter.status === "Open"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-600"
                          }`}
                        >
                          {member.assignedCounter.status}
                        </span>
                      ) : (
                        <span className="text-xs text-slate-400">
                          Not available
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <button
                        onClick={() => openAssignModal(member)}
                        title="Change Counter"
                        className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Pencil size={14} />
                        Assign
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Staff / Assign Counter Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editStaff ? "Assign Counter" : "Create Staff Account"}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  {editStaff
                    ? `Change counter for ${editStaff.name}`
                    : "Enter details to create a new staff account."}
                </p>
              </div>

              <button
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              {message && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {message}
                </div>
              )}

              {!editStaff && (
                <>
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Staff Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter full name"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Email Address
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="staff@example.com"
                      required
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">
                      Password
                    </label>

                    <input
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Create staff password"
                      required
                      minLength={6}
                      className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Select Counter
                </label>

                <select
                  name="counterId"
                  value={formData.counterId}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Choose a counter</option>

                  {counters.map((counter) => (
                    <option
                      key={counter._id}
                      value={counter._id}
                    >
                      {counter.name} ({counter.prefix}) - {counter.status}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving || counters.length === 0}
                  className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editStaff
                    ? "Update Assignment"
                    : "Create Staff"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StaffManagement;