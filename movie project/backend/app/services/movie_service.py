import requests
import os
from dotenv import load_dotenv
 
load_dotenv()
 
API_KEY = os.getenv("OMDB_API_KEY")
 
BASE_URL = "https://www.omdbapi.com/"
 
 
def search_movies(title):
 
    response = requests.get(
        BASE_URL,
        params={
            "apikey": API_KEY,
            "s": title
        }
    )
 
    data = response.json()
 
    return data
 
 
def get_movie_details(imdb_id):
 
    response = requests.get(
        BASE_URL,
        params={
            "apikey": API_KEY,
            "i": imdb_id
        }
    )
 
    data = response.json()
 
    return data
 