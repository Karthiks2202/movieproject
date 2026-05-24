import requests
from dotenv import load_dotenv
import os

load_dotenv()

OMDB_API_KEY = os.getenv("OMDB_API_KEY")

def search_movies(title: str):

    url = (
        f"https://www.omdbapi.com/"
        f"?apikey={OMDB_API_KEY}&s={title}"
    )

    response = requests.get(url)

    return response.json()

def get_movie(imdb_id: str):

    url = (
        f"https://www.omdbapi.com/"
        f"?apikey={OMDB_API_KEY}&i={imdb_id}"
    )

    response = requests.get(url)

    return response.json()