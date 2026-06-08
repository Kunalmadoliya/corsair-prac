"use client";

import {useState} from "react";
import {motion} from "framer-motion";

export default function Page() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    if (!message.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({message}),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Request failed");
      }

      setResponse(data.message);
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <div className="mx-auto max-w-7xl p-6">
        <div className="mb-8 border-b border-zinc-800 pb-4">
          <h1 className="text-3xl font-semibold">Corsair Dashboard</h1>

          <p className="mt-2 text-sm text-zinc-500">
            GitHub powered agent using Corsair MCP
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          <aside className="rounded-2xl border border-zinc-800 bg-zinc-950 p-5">
            <h2 className="mb-4 text-sm font-medium text-zinc-300">
              API Status
            </h2>

            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase text-zinc-500">Service</p>

                <p className="mt-1 text-sm text-emerald-400">Online</p>
              </div>

              <div>
                <p className="text-xs uppercase text-zinc-500">Provider</p>

                <p className="mt-1 text-sm">Corsair MCP</p>
              </div>

              <div>
                <p className="text-xs uppercase text-zinc-500">Plugin</p>

                <p className="mt-1 text-sm">GitHub</p>
              </div>

              {error && (
                <div className="rounded-lg border border-red-900 bg-red-950 p-3">
                  <p className="text-sm text-red-300">{error}</p>
                </div>
              )}
            </div>
          </aside>

          <section className="flex min-h-[700px] flex-col rounded-2xl border border-zinc-800 bg-zinc-950">
            <div className="flex-1 overflow-auto p-6">
              {response ? (
                <motion.div
                  initial={{opacity: 0, y: 8}}
                  animate={{opacity: 1, y: 0}}
                >
                  <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
                    <p className="whitespace-pre-wrap text-sm leading-7 text-zinc-300">
                      {response}
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="text-center">
                    <h3 className="text-lg font-medium">
                      Start a conversation
                    </h3>

                    <p className="mt-2 text-sm text-zinc-500">
                      Ask about repositories issues pull requests and more
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-zinc-800 p-4">
              <div className="flex gap-3">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey && !loading) {
                      e.preventDefault();
                      handleSubmit();
                    }
                  }}
                  placeholder="List my repositories..."
                  className="min-h-[56px] flex-1 resize-none rounded-xl border border-zinc-800 bg-black px-4 py-3 text-sm text-white outline-none"
                />

                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="rounded-xl bg-white px-6 text-sm font-medium text-black disabled:opacity-50"
                >
                  {loading ? "Running" : "Send"}
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
