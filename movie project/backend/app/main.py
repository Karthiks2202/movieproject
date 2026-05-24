from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Your OMDB API Key
API_KEY = "8b2506ba"


@app.get("/")
def home():
    return {"message": "Movie API Running"}


@app.get("/movies/search")
def search_movie(title: str):

    url = f"https://www.omdbapi.com/?apikey={API_KEY}&s={title}"

    response = requests.get(url)

    data = response.json()

    return data