
import { Clock3, UsersRound, ShieldCheck } from "lucide-react";
import Navbar from "../components/Navbar";
import CounterCard from "../components/CounterCard";
import Footer from "../components/Footer";

import useGetCounters from "../hooks/useGetCounters";
export default function Home() {
  const { counters, loading } = useGetCounters();
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[#0b2042] text-white">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=2000&q=85')",
          }}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#091b39] via-[#0b2042]/95 to-[#0b2042]/25" />

        <div className="mx-auto flex min-h-[380px] max-w-[1320px] items-center px-5 py-12 sm:px-8 sm:py-14 lg:min-h-[386px] lg:px-10">
          <div className="max-w-[610px]">
            <p className="text-sm font-semibold tracking-wide text-blue-200 sm:text-base">
              UNIVERSITY QUEUE MANAGEMENT
            </p>

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Skip the line.
              <br />
              Save{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
                your time.
              </span>
            </h1>

            <p className="mt-5 max-w-[540px] text-base leading-7 text-slate-200 sm:text-lg">
              Select your university counter, get a digital
              token and track your turn without standing
              in long queues.
            </p>

            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4">
              <div className="flex items-center gap-3">
                <Clock3
                  size={29}
                  className="shrink-0 text-blue-200"
                />
                <span className="text-sm leading-5 text-slate-100">
                  Track your queue
                  <br />
                  in real time
                </span>
              </div>

              <div className="flex items-center gap-3">
                <UsersRound
                  size={30}
                  className="shrink-0 text-blue-200"
                />
                <span className="text-sm leading-5 text-slate-100">
                  Less waiting
                  <br />
                  time
                </span>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck
                  size={30}
                  className="shrink-0 text-blue-200"
                />
                <span className="text-sm leading-5 text-slate-100">
                  Simple and
                  <br />
                  convenient
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Available Counters */}
      <section className="mx-auto max-w-[1320px] px-5 py-9 sm:px-8 sm:py-10 lg:px-10">
        <div className="mb-5">
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            Available Counters
          </h2>

          <p className="mt-2 text-base text-slate-500">
            Select the service you want to visit.
          </p>
        </div>

      
{loading ? (
  <p>Loading counters...</p>
) : (
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
    {counters.map((counter) => (
      <CounterCard
        key={counter._id}
        counter={counter}
      />
    ))}
  </div>
)}

      </section>

      <Footer />
    </div>
  );
}
