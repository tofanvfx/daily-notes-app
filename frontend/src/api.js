// src/api.js
// ---------------------------------------------------------
// This file handles all communication with the Backend API.
// We use the 'fetch' API (built-in browser tool) to make requests.
// ---------------------------------------------------------

const API_URL = "http://127.0.0.1:8000"; // Address of our FastAPI backend

// 1. FETCH ALL NOTES
export const fetchNotes = async () => {
    try {
        const response = await fetch(`${API_URL}/notes`);
        if (!response.ok) {
            throw new Error("Failed to fetch notes");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error fetching notes:", error);
        throw error;
    }
};

// 2. CREATE A NEW NOTE
export const createNote = async (note) => {
    try {
        const response = await fetch(`${API_URL}/notes`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(note),
        });
        if (!response.ok) {
            throw new Error("Failed to create note");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Error adding note:", error);
        throw error;
    }
};
