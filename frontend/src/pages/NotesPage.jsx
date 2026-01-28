// src/pages/NotesPage.jsx
// ---------------------------------------------------------
// This is the main Page of our application.
// It holds the "State" (list of notes) and manages data fetching.
// ---------------------------------------------------------
import React, { useEffect, useState } from "react";
import { fetchNotes, createNote } from "../api";
import NoteList from "../components/NoteList";
import NoteForm from "../components/NoteForm";

function NotesPage() {
    const [notes, setNotes] = useState([]);

    // 1. FETCH NOTES ON LOAD
    // useEffect runs once when the component mounts.
    useEffect(() => {
        loadNotes();
    }, []);

    const loadNotes = async () => {
        try {
            const data = await fetchNotes();
            setNotes(data);
        } catch (error) {
            alert("Failed to load notes. Is the backend running?");
        }
    };

    // 2. HANDLE ADD NOTE
    // This function is passed down to NoteForm.
    const handleAddNote = async (newNote) => {
        try {
            const createdNote = await createNote(newNote);
            // Update state by adding the new note to the list
            setNotes([...notes, createdNote]);
        } catch (error) {
            alert("Failed to add note.");
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-4">
            <h1 className="text-4xl font-extrabold text-center text-blue-800 mb-8">Daily Notes</h1>
            <NoteForm onAddNote={handleAddNote} />
            <hr className="mb-8 border-gray-300" />
            <NoteList notes={notes} />
        </div>
    );
}

export default NotesPage;
