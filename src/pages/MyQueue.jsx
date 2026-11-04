import useGetMyQueue from "../hooks/useGetMyQueue";
import {
  Clock,
  CheckCircle,
  Users,
  Ticket,
} from "lucide-react";

const MyQueue = () => {
  const { tokens, loading } = useGetMyQueue();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading your queue...
      </div>
    );
  }

  if (tokens.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <Ticket size={50} className="text-blue-600" />

        <h2 className="text-2xl font-bold mt-4">
          No Tokens Yet
        </h2>

        <p className="text-gray-500 mt-2">
          You haven't generated any tokens.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-slate-800">
          My Queue
        </h1>

        <p className="text-slate-500 mt-2">
          Track your tokens and waiting position.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          {tokens.map((token) => (

            <div
              key={token._id}
              className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200"
            >

              <div className="flex justify-between items-center">

                <h2 className="text-lg font-semibold">
                  {token.counter?.name}
                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    token.status === "Waiting"
                      ? "bg-yellow-100 text-yellow-700"
                      : token.status === "Serving"
                      ? "bg-green-100 text-green-700"
                      : token.status === "Completed"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {token.status}
                </span>

              </div>

              <div className="mt-6 text-center bg-blue-50 rounded-xl p-6">

                <p className="text-slate-500 text-sm">
                  Your Token Number
                </p>

                <h1 className="text-4xl font-bold text-blue-700 mt-2">
                  {token.tokenNumber}
                </h1>

              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">

                <div className="bg-slate-50 p-4 rounded-xl">

                  <Users className="text-blue-600" />

                  <p className="text-sm text-slate-500 mt-2">
                    Queue Position
                  </p>

                  <h3 className="text-xl font-bold">
                    {token.status === "Waiting"
                      ? token.position
                      : "-"}
                  </h3>

                </div>

                <div className="bg-slate-50 p-4 rounded-xl">

                  <Clock className="text-blue-600" />

                  <p className="text-sm text-slate-500 mt-2">
                    Currently Serving
                  </p>

                  <h3 className="text-xl font-bold">
                    {token.servingToken || "-"}
                  </h3>

                </div>

              </div>

              {token.status === "Serving" && (
                <div className="mt-5 bg-green-50 text-green-700 p-3 rounded-xl flex items-center gap-2">
                  <CheckCircle size={20} />
                  It's your turn! Please visit the counter.
                </div>
              )}

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default MyQueue;