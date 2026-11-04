import { useEffect, useState } from "react";
import axios from "axios";

const StaffDashboard = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  const getQueue = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/api/staff/queue",
        { withCredentials: true }
      );

      setTokens(data.tokens);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // Queue action
  const handleAction = async (action) => {
    try {
      const { data } = await axios.post(
        `http://localhost:5000/api/staff/${action}`,
        {},
        { withCredentials: true }
      );

      alert(data.message);
      getQueue();

    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
      getQueue();
    }
  };

  useEffect(() => {
    getQueue();
  }, []);

  const servingToken = tokens.find(
    (token) => token.status === "Serving"
  );

  const waitingTokens = tokens.filter(
    (token) => token.status === "Waiting"
  );

  if (loading) {
    return <h2 className="p-8">Loading dashboard...</h2>;
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-slate-800">
          Staff Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Manage your counter queue.
        </p>

        {/* Current Serving */}
        <div className="bg-white rounded-2xl p-6 mt-8 shadow-sm">

          <h2 className="text-lg font-semibold">
            Currently Serving
          </h2>

          <h1 className="text-5xl font-bold text-blue-600 mt-4">
            {servingToken?.tokenNumber || "No Token"}
          </h1>

          <p className="text-slate-500 mt-2">
            {servingToken?.user?.name || "No student currently serving"}
          </p>

          <div className="flex flex-wrap gap-3 mt-6">

            <button
              onClick={() => handleAction("call-next")}
              disabled={!!servingToken || waitingTokens.length === 0}
              className="bg-blue-600 text-white px-5 py-3 rounded-xl disabled:bg-slate-300"
            >
              Call Next
            </button>

            <button
              onClick={() => handleAction("complete")}
              disabled={!servingToken}
              className="bg-green-600 text-white px-5 py-3 rounded-xl disabled:bg-slate-300"
            >
              Complete
            </button>

            <button
              onClick={() => handleAction("skip")}
              disabled={!servingToken}
              className="bg-red-600 text-white px-5 py-3 rounded-xl disabled:bg-slate-300"
            >
              Skip
            </button>

          </div>
        </div>

        {/* Waiting List */}
        <div className="bg-white rounded-2xl p-6 mt-6 shadow-sm">

          <h2 className="text-xl font-semibold mb-5">
            Waiting Students ({waitingTokens.length})
          </h2>

          {waitingTokens.length === 0 ? (
            <p className="text-slate-500">
              No students waiting.
            </p>
          ) : (
            waitingTokens.map((token) => (
              <div
                key={token._id}
                className="flex justify-between items-center border-b py-4"
              >
                <div>
                  <h3 className="font-bold">
                    {token.tokenNumber}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {token.user?.name}
                  </p>
                </div>

                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                  Waiting
                </span>
              </div>
            ))
          )}

        </div>

      </div>
    </div>
  );
};

export default StaffDashboard;