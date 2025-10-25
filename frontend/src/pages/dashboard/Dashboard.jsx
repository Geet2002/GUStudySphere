import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import Sidebar from "../../components/Sidebar";
import MainFeed from "../../components/MainFeed";
import CreateCommunityModal from "../../components/CreateCommunityModal";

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
  const [hideFeed, setHideFeed] = useState(false);

  useEffect(() => {
    const fresh =
      sessionStorage.getItem("hideCommunityFeed") === "true" ||
      localStorage.getItem("justRegistered") === "true";
    setHideFeed(!!fresh);
    // TODO: load communities from API here
  }, []);

  const clearHideFlag = () => {
    sessionStorage.removeItem("hideCommunityFeed");
    localStorage.removeItem("justRegistered");
    setHideFeed(false);
  };

  useEffect(() => {
    setPosts([]);
  }, [selected]);

  const filtered = communities.filter(
    (c) =>
      c.name?.toLowerCase().includes(query.toLowerCase()) ||
      c.institute?.toLowerCase().includes(query.toLowerCase())
  );

  const handleJoin = (id) => {
    setJoined((s) => new Set([...Array.from(s), id]));
    setCommunities((prev) => prev.map((c) => (c.id === id ? { ...c, members: (c.members || 0) + 1 } : c)));
    clearHideFlag();
  };

  const handleLeave = (id) => {
    setJoined((s) => {
      const copy = new Set(s);
      copy.delete(id);
      return copy;
    });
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
    clearHideFlag();
  };

  const handleSelect = (c) => {
    setSelected(c);
    setPosts([]);
  };

  const handleUpload = () => {
    alert("Implement upload flow: choose file, select community and post metadata.");
  };

  const handleSignOut = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-[#0d0d0d] text-gray-900 dark:text-gray-100">
  <Header query={query} setQuery={setQuery} />

      <div className="container mx-auto px-6 py-8 flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <Sidebar
          communities={filtered}
          joined={joined}
          selectedId={selected?.id}
          onSelect={handleSelect}
          onJoin={handleJoin}
          onLeave={handleLeave}
          onOpenCreate={() => setShowCreate(true)}
          query={query}
          setQuery={setQuery}
        />

        <MainFeed
          hideFeed={hideFeed}
          clearHideFlag={clearHideFlag}
          selected={selected}
          posts={posts}
          onUpload={handleUpload}
          onJoin={handleJoin}
          joined={joined}
        />
      </div>

      <CreateCommunityModal
        show={showCreate}
        onClose={() => setShowCreate(false)}
        onSubmit={handleCreate}
        creatingName={creatingName}
        setCreatingName={setCreatingName}
        creatingInstitute={creatingInstitute}
        setCreatingInstitute={setCreatingInstitute}
      />
    </div>
  );
};

export default Dashboard;