import {
  Clock,
  CheckCircle2,
  Search,
  Trash2,
  Target,
} from "lucide-react";
import { useState } from "react";

const historyData = [
  {
    id: 1,
    text: "Hello",
    translation: "नमस्ते",
    confidence: "98%",
    time: "Just now",
  },
  {
    id: 2,
    text: "Thank You",
    translation: "धन्यवाद",
    confidence: "95%",
    time: "2 hours ago",
  },
  {
    id: 3,
    text: "Good Morning",
    translation: "सुप्रभात",
    confidence: "97%",
    time: "Yesterday",
  },
];

const History = () => {
  const [search, setSearch] = useState("");
  const [history, setHistory] = useState(historyData);

  const filteredHistory = history.filter((item) =>
    item.text.toLowerCase().includes(search.toLowerCase())
  );

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-slate-950 p-8">

      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center">
              <Clock className="text-cyan-400" size={28} />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">
                Recognition History
              </h1>

              <p className="text-slate-400 mt-1">
                View your previous sign language recognitions.
              </p>
            </div>

          </div>

          {/* Clear History */}
          <button
            onClick={clearHistory}
            disabled={history.length === 0}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600 hover:bg-red-500 disabled:bg-red-900 disabled:cursor-not-allowed text-white font-semibold transition"
          >
            <Trash2 size={18} />
            Clear History
          </button>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-slate-400 text-sm">
                  Total Recognitions
                </p>

                <h2 className="text-3xl font-bold text-white mt-2">
                  {history.length}
                </h2>
              </div>

              <div className="w-11 h-11 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                <Clock className="text-cyan-400" size={22} />
              </div>

            </div>

          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <div className="flex items-center justify-between">

              <div>
                <p className="text-slate-400 text-sm">
                  Average Confidence
                </p>

                <h2 className="text-3xl font-bold text-white mt-2">
                  {history.length > 0 ? "96.7%" : "0%"}
                </h2>
              </div>

              <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center">
                <Target className="text-green-400" size={22} />
              </div>

            </div>

          </div>

        </div>

        {/* Search */}
        <div className="relative mb-6">

          <Search
            size={20}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="text"
            placeholder="Search recognized signs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-12 pr-4 py-4 text-white outline-none focus:border-cyan-400"
          />

        </div>

        {/* History List */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">

          <div className="px-6 py-5 border-b border-slate-800">
            <h2 className="text-xl font-bold text-white">
              Recent Recognitions
            </h2>
          </div>

          {filteredHistory.length > 0 ? (
            <div className="divide-y divide-slate-800">

              {filteredHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:bg-slate-800/40 transition"
                >

                  {/* Recognition */}
                  <div className="flex items-center gap-4">

                    <div className="w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center">
                      <CheckCircle2
                        size={22}
                        className="text-green-400"
                      />
                    </div>

                    <div>
                      <h3 className="text-white font-semibold text-lg">
                        {item.text}
                      </h3>

                      <p className="text-slate-400 text-sm mt-1">
                        Translation: {item.translation}
                      </p>
                    </div>

                  </div>

                  {/* Confidence + Time */}
                  <div className="flex items-center gap-6 md:text-right">

                    <div>
                      <p className="text-cyan-400 font-bold">
                        {item.confidence}
                      </p>

                      <p className="text-slate-500 text-xs">
                        Confidence
                      </p>
                    </div>

                    <div>
                      <p className="text-slate-300 text-sm">
                        {item.time}
                      </p>

                      <p className="text-slate-500 text-xs mt-1">
                        Recognition time
                      </p>
                    </div>

                  </div>

                </div>
              ))}

            </div>
          ) : (
            <div className="p-12 text-center">

              <Clock
                size={48}
                className="text-slate-600 mx-auto mb-4"
              />

              <h2 className="text-xl font-semibold text-white">
                No Recognition History
              </h2>

              <p className="text-slate-400 mt-2">
                Your recognized signs will appear here.
              </p>

            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default History;