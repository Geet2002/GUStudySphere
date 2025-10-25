import React from "react";
import { Upload } from "lucide-react";

const MainFeed = ({
    hideFeed,
    clearHideFlag,
    selected,
    posts,
    onUpload,
    onJoin,
    joined,
}) => {
    if (hideFeed) {
        return (
            <main className="col-span-1 lg:col-span-3 space-y-6">
                <div className="bg-white dark:bg-[#121212] rounded-lg p-8 border border-gray-200 dark:border-gray-800 shadow-sm text-center">
                    <h2 className="text-lg font-semibold mb-2">Welcome to GUStudySphere</h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Create a community or join an existing one to start sharing notes and PYQs.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <button
                            onClick={() => { clearHideFlag(); }}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md"
                        >
                            Create Community
                        </button>
                        <button
                            onClick={() => clearHideFlag()}
                            className="px-4 py-2 border rounded-md border-gray-300 dark:border-gray-700"
                        >
                            Browse Communities
                        </button>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="col-span-1 lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-[#121212] rounded-lg p-4 border border-gray-200 dark:border-gray-800 shadow-sm flex items-start justify-between">
                <div>
                    <div className="text-lg font-semibold">{selected ? selected.name : "Select a community"}</div>
                    <div className="text-sm text-gray-500">{selected ? selected.institute : "Browse communities to join"}</div>
                </div>

                <div className="flex items-center gap-3">
                    <button onClick={onUpload} className="px-3 py-2 bg-green-600 text-white rounded flex items-center gap-2">
                        <Upload size={16} /> Share
                    </button>
                    <button
                        onClick={() => {
                            if (!selected) return alert("Select a community first");
                            if (!joined.has(selected.id)) onJoin(selected.id);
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
                                        <div className="text-xs text-gray-500">{p.author} · {p.time} · {p.type?.toUpperCase()}</div>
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
    );
}

export default MainFeed;