import React from "react";
import { PlusCircle } from "lucide-react";
import CommunityList from "./CommunityList";

const Sidebar = ({
    communities,
    joined,
    selectedId,
    onSelect,
    onJoin,
    onLeave,
    onOpenCreate,
    query,
    setQuery,
}) => {
    return (
        <aside className="col-span-1">
            <div className="bg-white dark:bg-[#121212] rounded-lg p-4 border border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                    <div className="font-semibold">Communities</div>
                    <button
                        onClick={onOpenCreate}
                        className="flex items-center gap-2 text-sm text-blue-600 dark:text-blue-400"
                    >
                        <PlusCircle size={16} /> Create
                    </button>
                </div>

                <CommunityList
                    items={communities}
                    joinedSet={joined}
                    selectedId={selectedId}
                    onSelect={onSelect}
                    onJoin={onJoin}
                    onLeave={onLeave}
                />
            </div>
        </aside>
    );
}

export default Sidebar;