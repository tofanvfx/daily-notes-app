# main.py
# ---------------------------------------------------------
# This is the entry point of our Backend Application.
# It ties everything together: Database, Models, API Routes.
# ---------------------------------------------------------

from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List

# Import our own modules
import models, schemas, crud, database

# 1. CREATE TABLES
# This line tells SQLAlchemy to create the tables in the database
# if they don't exist yet. Ideally, you use migrations (Alembic)
# for this, but for a simple learning app, this is fine.
models.Base.metadata.create_all(bind=database.engine)

# 2. INITIALIZE APP
app = FastAPI()

# 3. CORS SETUP (Cross-Origin Resource Sharing)
# Since our Frontend runs on a different port (usually 5173 for Vite)
# than our Backend (8000), the browser will block requests by default.
# We need to explicitly allow the frontend to talk to the backend.
origins = [
    "http://localhost:5173", # Vite default port
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"], # Allow all methods (GET, POST, etc.)
    allow_headers=["*"],
)

# 4. API ROUTES

@app.get("/notes", response_model=List[schemas.Note])
def read_notes(db: Session = Depends(database.get_db)):
    """
    Endpoint to Get All Notes.
    Method: GET
    URL: /notes
    """
    notes = crud.get_notes(db)
    return notes

@app.post("/notes", response_model=schemas.Note)
def create_note(note: schemas.NoteCreate, db: Session = Depends(database.get_db)):
    """
    Endpoint to Create a New Note.
    Method: POST
    URL: /notes
    Body: JSON object { "title": "...", "content": "..." }
    """
    return crud.create_note(db=db, note=note)

# 5. ROOT ENDPOINT (Optional)
@app.get("/")
def read_root():
    return {"message": "Welcome to Daily Notes API!"}
