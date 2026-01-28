# models.py
# ---------------------------------------------------------
# This file defines the structure of our Database Tables.
# We use SQLAlchemy "Models" to define tables as Python classes.
# ---------------------------------------------------------

from sqlalchemy import Column, Integer, String, Text
from database import Base

class Note(Base):
    """
    SQLAlchemy Model for the 'notes' table.
    
    Attributes:
        id (int): Unique identifier for each note (Primary Key).
        title (str): The title of the note.
        content (str): The main text content of the note.
    """
    
    # 1. TABLE NAME
    # This will be the name of the table in the SQLite database.
    __tablename__ = "notes"

    # 2. COLUMNS
    # Define the columns (fields) of the table.
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    content = Column(Text)
