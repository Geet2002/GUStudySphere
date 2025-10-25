import React from "react";

const CommunityItem = ({ community, selected, isJoined, onSelect, onJoin, onLeave }) => {
    return (
        <div
            onClick={() => onSelect(community)}
            className={`flex items-center justify-between p-2 rounded hover:bg-gray-50 dark:hover:bg-[#161616] cursor-pointer ${selected ? "bg-gray-50 dark:bg-[#161616]" : ""
                }`}
        >
            <div>
                <div className="font-medium text-sm">{community.name}</div>
                <div className="text-xs text-gray-500">
                    {community.institute} · {community.members} members
                </div>
            </div>

            <div>
                {isJoined ? (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onLeave(community.id);
                        }}
                        className="text-xs px-2 py-1 bg-gray-200 dark:bg-[#1a1a1a] rounded"
                    >
                        Joined
                    </button>
                ) : (
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onJoin(community.id);
                        }}
                        className="text-xs px-2 py-1 bg-blue-600 text-white rounded"
                    >
                        Join
                    </button>
                )}
            </div>
        </div>
    );
}

export default CommunityItem;