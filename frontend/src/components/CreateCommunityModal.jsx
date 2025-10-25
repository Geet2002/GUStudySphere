import React from "react";

const CreateCommunityModal = ({
    show,
    onClose,
    onSubmit,
    creatingName,
    setCreatingName,
    creatingInstitute,
    setCreatingInstitute,
}) => {
    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white dark:bg-[#121212] rounded-lg p-6 w-full max-w-md border border-gray-200 dark:border-gray-800">
                <h4 className="text-lg font-semibold mb-3">Create Community</h4>
                <form onSubmit={onSubmit} className="space-y-3">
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
                        <button type="button" onClick={onClose} className="px-3 py-2 rounded">Cancel</button>
                        <button type="submit" className="px-3 py-2 bg-blue-600 text-white rounded">Create</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default CreateCommunityModal;