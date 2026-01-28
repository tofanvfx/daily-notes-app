// src/components/NoteForm.jsx
// ---------------------------------------------------------
// This component is a Form to create a new note.
// It has state for title and content.
// When submitted, it calls the "onAddNote" function passed from the parent.
// ---------------------------------------------------------
import React, { useState } from "react";

function NoteForm({ onAddNote }) {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent page reload
        if (!title || !content) return;

        // Call the parent function with the new note data
        onAddNote({ title, content });

        // Clear the form
        setTitle("");
        setContent("");
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Add a New Note</h2>

            <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter note title..."
                    required
                />
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 font-bold mb-2">Content</label>
                <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 h-32"
                    placeholder="Enter note details..."
                    required
                />
            </div>

            <button
                type="submit"
                className="w-full bg-blue-600 text-white font-bold py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
            >
                Add Note
            </button>
        </form>
    );
}

export default NoteForm;
