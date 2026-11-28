import { useEffect, useState } from "react";
import axios from "axios";
import {
  Plus,
  Pencil,
  Power,
  Building2,
  X,
  RefreshCw,
} from "lucide-react";

const API = "http://localhost:5000/api/counters";

const CounterManagement = () => {
  const [counters, setCounters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    prefix: "",
  });

  // Get All Counters
  const getCounters = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API, {
        withCredentials: true,
      });

      setCounters(response.data.counters);
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Failed to load counters"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getCounters();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: name === "prefix" ? value.toUpperCase() : value,
    });
  };

  // Open Add Modal
  const openAddModal = () => {
    setEditId(null);
    setFormData({
      name: "",
      description: "",
      prefix: "",
    });
    setMessage("");
    setShowModal(true);
  };

  // Open Edit Modal
  const openEditModal = (counter) => {
    setEditId(counter._id);

    setFormData({
      name: counter.name,
      description: counter.description,
      prefix: counter.prefix,
    });

    setMessage("");
    setShowModal(true);
  };

  // Create / Update Counter
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      if (editId) {
        await axios.put(`${API}/${editId}`, formData, {
          withCredentials: true,
        });
      } else {
        await axios.post(API, formData, {
          withCredentials: true,
        });
      }

      setShowModal(false);
      setEditId(null);

      await getCounters();
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  // Change Counter Status
  const toggleStatus = async (counter) => {
    const newStatus =
      counter.status === "Open" ? "Closed" : "Open";

    try {
      await axios.patch(
        `${API}/${counter._id}/status`,
        { status: newStatus },
        { withCredentials: true }
      );

      getCounters();
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to update counter status"
      );
    }
  };

  return (
    <div>
      {/* Heading */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Counter Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create, update and manage your campus service counters.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={getCounters}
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
            Add Counter
          </button>
        </div>
      </div>

      {/* Message */}
      {message && !showModal && (
        <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
          {message}
        </div>
      )}

      {/* Summary */}
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Counters</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {counters.length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Open Counters</p>
          <h2 className="mt-2 text-3xl font-bold text-emerald-600">
            {counters.filter((c) => c.status === "Open").length}
          </h2>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Closed Counters</p>
          <h2 className="mt-2 text-3xl font-bold text-red-500">
            {counters.filter((c) => c.status === "Closed").length}
          </h2>
        </div>
      </div>

      {/* Counter Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-bold text-slate-800">
            All Service Counters
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Manage all registered campus counters.
          </p>
        </div>

        {loading ? (
          <div className="p-12 text-center text-slate-500">
            Loading counters...
          </div>
        ) : counters.length === 0 ? (
          <div className="p-12 text-center">
            <Building2
              size={40}
              className="mx-auto mb-3 text-slate-300"
            />
            <p className="font-semibold text-slate-700">
              No counters found
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Create your first service counter.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-6 py-4">Counter</th>
                  <th className="px-6 py-4">Prefix</th>
                  <th className="px-6 py-4">Next Token</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {counters.map((counter) => (
                  <tr
                    key={counter._id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-800">
                        {counter.name}
                      </p>
                      <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                        {counter.description}
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-700">
                        {counter.prefix}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm font-semibold text-slate-700">
                      {counter.prefix}
                      {String(counter.nextTokenNumber).padStart(3, "0")}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          counter.status === "Open"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {counter.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => openEditModal(counter)}
                          title="Edit Counter"
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => toggleStatus(counter)}
                          title="Change Status"
                          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                        >
                          <Power size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4">
          <div className="w-full max-w-lg rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editId ? "Edit Counter" : "Add New Counter"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Enter the counter details below.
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
                <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                  {message}
                </p>
              )}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Counter Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Fee Counter"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe counter services..."
                  required
                  rows="3"
                  className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Token Prefix
                </label>
                <input
                  type="text"
                  name="prefix"
                  value={formData.prefix}
                  onChange={handleChange}
                  placeholder="e.g. F"
                  required
                  maxLength={3}
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm uppercase outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
                <p className="mt-1 text-xs text-slate-400">
                  Example: F001, S001, B001
                </p>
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
                  disabled={saving}
                  className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  {saving
                    ? "Saving..."
                    : editId
                    ? "Update Counter"
                    : "Create Counter"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CounterManagement;