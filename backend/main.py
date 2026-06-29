from fastapi import FastAPI
from app.db.supabase import supabase

app = FastAPI(title="Rental AI API")


@app.get("/")
def home():
    return {"message": "Rental AI Backend Running"}


@app.get("/test-db")
def test_db():
    return {
        "status": "Connected to Supabase"
    }