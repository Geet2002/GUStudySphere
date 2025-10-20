import React, { useEffect, useState } from "react";
import {
  BookMarked,
  Search,
  PlusCircle,
  MessageSquare,
  Upload,
  LogOut,
  Bell,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import CommunityList from "../../components/communities/CommunityList";

const mockCommunities = [
  { id: "c1", name: "IIT Bombay · CSE", institute: "IIT Bombay", members: 420 },
  { id: "c2", name: "University of Delhi · Physics", institute: "University of Delhi", members: 210 },
  { id: "c3", name: "Anna University · EEE", institute: "Anna University", members: 98 },
];

const mockPosts = {
  c1: [
    { id: "p1", author: "Sakshi", type: "note", title: "Signals Notes (Week 3)", time: "2h ago" },
    { id: "p2", author: "Rajan", type: "pyq", title: "CSE PYQ 2020 - Solved", time: "1d ago" },
  ],
  c2: [
    { id: "p3", author: "Neha", type: "note", title: "Quantum Mechanics - Short Notes", time: "3h ago" },
  ],
  c3: [],
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [communities, setCommunities] = useState([]);
  const [joined, setJoined] = useState(new Set());
  const [selected, setSelected] = useState(null);
  const [posts, setPosts] = useState([]);
  const [showCreate, setShowCreate] = useState(false);
  const [creatingName, setCreatingName] = useState("");
  const [creatingInstitute, setCreatingInstitute] = useState("");

  // new: show suggestion for freshly registered users
  const [justRegistered, setJustRegistered] = useState(false);

  useEffect(() => {
    // load initial mock data
    setCommunities(mockCommunities);
    setSelected(mockCommunities[0]);
    setPosts(mockPosts[mockCommunities[0].id] || []);

    // detect "just registered" flag (set this in signup flow)
    const jr = localStorage.getItem("justRegistered") === "true";
    setJustRegistered(jr);
  }, []);

  useEffect(() => {
    if (selected) {
      setPosts(mockPosts[selected.id] || []);
    }
  }, [selected]);

  const filtered = communities.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.institute.toLowerCase().includes(query.toLowerCase())
  );

  const clearJustRegisteredFlag = () => {
    localStorage.removeItem("justRegistered");
    setJustRegistered(false);
  };

  const handleJoin = (id) => {
    // add to joined set
    setJoined((s) => new Set([...Array.from(s), id]));
    // increment member count for the community in the list so UI stays consistent
    setCommunities((prev) => prev.map((c) => (c.id === id ? { ...c, members: (c.members || 0) + 1 } : c)));
    // if user was just registered, clear the suggestion so they see full dashboard
    clearJustRegisteredFlag();
  };

  const handleLeave = (id) => {
    setJoined((s) => {
      const copy = new Set(s);
      copy.delete(id);
      return copy;
    });
    // decrement member count (min 0)
    setCommunities((prev) => prev.map((c) => (c.id === id ? { ...c, members: Math.max(0, (c.members || 1) - 1) } : c)));
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!creatingName || !creatingInstitute) return;
    const newC = {
      id: `c_${Date.now()}`,
      name: `${creatingInstitute} · ${creatingName}`,
      institute: creatingInstitute,
      members: 1,
    };
    setCommunities((s) => [newC, ...s]);
    setJoined((s) => new Set([...Array.from(s), newC.id]));
    setSelected(newC);
    setShowCreate(false);
    setCreatingName("");
    setCreatingInstitute("");
    setPosts([]);
    // created community => clear just-registered suggestion
    clearJustRegisteredFlag();
  };

  const handleSelect = (c) => {
    setSelected(c);
    setPosts(mockPosts[c.id] || []);
  };

  const handleUpload = () => {
    // placeholder for upload flow
    alert("Implement upload flow: choose file, select community and post metadata.");
  };

  const handleSignOut = () => {
    // clear auth then navigate
    // localStorage.removeItem("token");
    navigate("/login");
  };

  // If user just registered, show only the suggestion card (Create or Join)
  if (justRegistered) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-[#0d0d0d] text-gray-900 dark:text-gray-100">
        <header className="bg-white/80 dark:bg-[#121212]/80 shadow sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800">
          <div className="container mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 dark:bg-blue-500 p-2 rounded-lg">
                <BookMarked className="text-white" />
              </div>
              <h1 className="text-xl font-semibold">GUStudySphere</h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={handleSignOut} className="flex items-center gap-2 bg-red-600 dark:bg-red-500 text-white px-3 py-2 rounded-lg">
                <LogOut size={16} /> Sign out
              </button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-24 flex-1 flex items-center justify-center">
          <div className="bg-white dark:bg-[#121212] rounded-lg p-8 w-full max-w-2xl border border-gray-200 dark:border-gray-800 shadow-sm text-center">
            <h2 className="text-2xl font-semibold mb-3">Welcome to GUStudySphere!</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
              Create a community for your institute/class or join existing communities to start sharing notes and PYQs.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => { setShowCreate(true); clearJustRegisteredFlag(); }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md"
              >
                Create Community
              </button>

              <button
                onClick={() => { clearJustRegisteredFlag(); /* reveals full dashboard */ }}
                className="px-4 py-2 border rounded-md border-gray-300 dark:border-gray-700"
              >
                Browse Communities
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-4">You can always create a community later from the dashboard.</p>
          </div>
        </main>

        {/* Create community modal (still available while suggestion is shown) */}
        {showCreate && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-[#121212] rounded-lg p-6 w-full max-w-md border border-gray-200 dark:border-gray-800">
              <h4 className="text-lg font-semibold mb-3">Create Community</h4>
              <form onSubmit={handleCreate} className="space-y-3">
                <input
                  value={creatingName}
                  onChange={(e) => setCreatingName(e.target.value)}
                  placeholder="Community (e.g. CSE, Physics - Year 3)"
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded"
                />
                <input
                  value={creatingInstitute}
                  onChange={(e) => setCreatingInstitute(e.target.value)}
                  placeholder="Institute name (e.g. IIT Bombay)"
                  className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded"
                />
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setShowCreate(false)} className="px-3 py-2 rounded">Cancel</button>
                  <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded">Create</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <footer className="text-center py-6 border-t border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-500 text-sm">
          © {new Date().getFullYear()} GUStudySphere. All rights reserved.
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-[#0d0d0d] text-gray-900 dark:text-gray-100">
      <header className="bg-white/80 dark:bg-[#121212]/80 shadow sticky top-0 z-40 border-b border-gray-200 dark:border-gray-800">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 dark:bg-blue-500 p-2 rounded-lg">
              <BookMarked className="text-white" />
            </div>
            <h1 className="text-xl font-semibold">GUStudySphere</h1>
            <nav className="ml-6 hidden md:flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300">
              <Link to="/dashboard" className="hover:underline">Communities</Link>
              <Link to="/profile" className="hover:underline">Profile</Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search communities or institute..."
                className="pl-9 pr-3 py-2 rounded-lg bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            </div>

            <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-[#161616]">
              <Bell />
            </button>

            <button
              onClick={handleSignOut}
              className="flex items-center gap-2 bg-red-600 dark:bg-red-500 text-white px-3 py-2 rounded-lg hover:opacity-95"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar: Communities */}
        <aside className="col-span-1">
          <div className="bg-white dark:bg-[#121212] rounded-lg p-4 border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold">Communities</div>
              <button
                onClick={() => setShowCreate(true)}
                className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400"
              >
                <PlusCircle size={16} /> Create
              </button>
            </div>

            <CommunityList
              items={filtered}
              joinedSet={joined}
              selectedId={selected?.id}
              onSelect={handleSelect}
              onJoin={handleJoin}
              onLeave={handleLeave}
            />
          </div>
        </aside>

        {/* Main: Selected community feed */}
        <main className="col-span-1 lg:col-span-3 space-y-6">
          <div className="bg-white dark:bg-[#121212] rounded-lg p-4 border border-gray-200 dark:border-gray-800 shadow-sm flex items-start justify-between">
            <div>
              <div className="text-lg font-semibold">{selected ? selected.name : "Select a community"}</div>
              <div className="text-sm text-gray-500">{selected ? selected.institute : "Browse communities to join"}</div>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={handleUpload} className="px-3 py-2 bg-green-600 text-white rounded flex items-center gap-2">
                <Upload size={16} /> Share
              </button>
              <button
                onClick={() => {
                  if (!selected) return alert("Select a community first");
                  if (!joined.has(selected.id)) handleJoin(selected.id);
                }}
                className="px-3 py-2 bg-blue-600 text-white rounded"
              >
                {selected && joined.has(selected.id) ? "Joined" : "Join"}
              </button>
            </div>
          </div>

          <section className="bg-white dark:bg-[#121212] rounded-lg p-4 border border-gray-200 dark:border-gray-800 shadow-sm">
            <h3 className="font-semibold mb-3">Latest shares</h3>

            {posts.length === 0 ? (
              <div className="text-sm text-gray-500">No posts yet in this community.</div>
            ) : (
              <ul className="space-y-3">
                {posts.map((p) => (
                  <li key={p.id} className="border-b last:border-b-0 pb-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-sm font-medium">{p.title}</div>
                        <div className="text-xs text-gray-500">{p.author} · {p.time} · {p.type.toUpperCase()}</div>
                      </div>
                      <div className="text-xs text-gray-400">{/* actions placeholder */}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="bg-white dark:bg-[#121212] rounded-lg p-4 border border-gray-200 dark:border-gray-800 shadow-sm">
            <h3 className="font-semibold mb-3">Community activity</h3>
            <div className="text-sm text-gray-500">Recent discussions, uploads and joins will appear here.</div>
          </section>
        </main>
      </div>

      {/* Create community modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-[#121212] rounded-lg p-6 w-full max-w-md border border-gray-200 dark:border-gray-800">
            <h4 className="text-lg font-semibold mb-3">Create Community</h4>
            <form onSubmit={handleCreate} className="space-y-3">
              <input
                value={creatingName}
                onChange={(e) => setCreatingName(e.target.value)}
                placeholder="Community (e.g. CSE, Physics - Year 3)"
                className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded"
              />
              <input
                value={creatingInstitute}
                onChange={(e) => setCreatingInstitute(e.target.value)}
                placeholder="Institute name (e.g. IIT Bombay)"
                className="w-full px-3 py-2 bg-gray-50 dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 rounded"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowCreate(false)} className="px-3 py-2 rounded">Cancel</button>
                <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="text-center py-6 border-t border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-500 text-sm">
        © {new Date().getFullYear()} GUStudySphere. All rights reserved.
      </footer>
    </div>
  );
}

/* Small presentational stat card kept for future use */
function StatCard({ title, value }) {
  return (
    <div className="bg-white dark:bg-[#121212] rounded-lg p-4 border border-gray-200 dark:border-gray-800 shadow-sm flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
        <div className="text-2xl font-bold">{value}</div>
      </div>
      <div className="text-blue-600 dark:text-blue-400">
        <BookMarked />
      </div>
    </div>
  );
}

export default Dashboard;