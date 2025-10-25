import React from "react";
import CommunityItem from "./CommunityItem";

const CommunityList = ({ items = [], joinedSet, selectedId, onSelect, onJoin, onLeave }) => {
    if (!items || items.length === 0) {
        return <div className="text-sm text-gray-500">No communities found.</div>;
    }

    return (
        <div className="space-y-2 max-h-[48vh] overflow-auto pr-2">
            {items.map((c) => (
                <CommunityItem
                    key={c.id}
                    community={c}
                    selected={selectedId === c.id}
                    isJoined={joinedSet.has(c.id)}
                    onSelect={onSelect}
                    onJoin={onJoin}
                    onLeave={onLeave}
                />
            ))}
        </div>
    );
}

export default CommunityList;