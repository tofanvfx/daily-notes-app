# database.py
# ---------------------------------------------------------
# This file handles the connection to the SQLite database.
# It sets up the "Engine" (the connection) and the "Session"
# (the handle used to talk to the database).
# ---------------------------------------------------------

from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# 1. DATABASE URL
# We are using SQLite, so the URL is simple.
# "sqlite:///./daily_notes.db" means create a file named
# "daily_notes.db" in the same directory as this app.
SQLALCHEMY_DATABASE_URL = "sqlite:///./daily_notes.db"

# 2. CREATE ENGINE
# The "connect_args" is needed only for SQLite to allow
# multiple threads to interact with the database (common in web apps).
engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)

# 3. CREATE SESSION LOCAL
# This acts as a factory for database sessions.
# We will use this in our API to create a new session for each request.
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# 4. DECLARATIVE BASE
# This is a base class for our database models.
# All our models (tables) will inherit from this Base.
Base = declarative_base()

# 5. DEPENDENCY
# This helper function ensures we open a database session
# when a request comes in, and CLOSE it when the request handles.
# It prevents connection leaks.
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
