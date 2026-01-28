// src/components/NoteList.jsx
// ---------------------------------------------------------
// This component displays the list of notes.
// It receives the list of notes as a "prop" from the parent.
// ---------------------------------------------------------
import React from "react";

function NoteList({ notes }) {
    return (
        <div className="space-y-4">
            {notes.map((note) => (
                <div key={note.id} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{note.title}</h3>
                    <p className="text-gray-600 whitespace-pre-wrap">{note.content}</p>
                </div>
            ))}

            {notes.length === 0 && (
                <p className="text-center text-gray-500 mt-8">No notes yet. Add one above!</p>
            )}
        </div>
    );
}

export default NoteList;
