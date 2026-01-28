# crud.py
# ---------------------------------------------------------
# This file contains the logic to interact with the database.
# CRUD = Create, Read, Update, Delete.
# We keep this logic separate from the API routes (main.py)
# to keep the code clean and organized.
# ---------------------------------------------------------

from sqlalchemy.orm import Session
import models, schemas

def get_notes(db: Session):
    """
    Fetch all notes from the database.
    Equivalent to SQL: SELECT * FROM notes;
    """
    return db.query(models.Note).all()

def create_note(db: Session, note: schemas.NoteCreate):
    """
    Create a new note in the database.
    
    1. Create a model instance from the schema data.
    2. Add it to the session.
    3. Commit (save) the transaction.
    4. Refresh to get the generated ID.
    """
    db_note = models.Note(title=note.title, content=note.content)
    db.add(db_note)
    db.commit()
    db.refresh(db_note)
    return db_note
