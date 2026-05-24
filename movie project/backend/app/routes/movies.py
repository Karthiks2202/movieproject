from fastapi import APIRouter, HTTPException

from app.services.omdb_service import (
    search_movies,
    get_movie
)

router = APIRouter()

@router.get("/movies/search")
def movie_search(title: str):

    data = search_movies(title)

    print(data)

    if data.get("Response") == "False":

        raise HTTPException(
            status_code=404,
            detail=data.get("Error")
        )

    return data

@router.get("/movies/{imdb_id}")
def movie_details(imdb_id: str):

    data = get_movie(imdb_id)

    if data.get("Response") == "False":

        raise HTTPException(
            status_code=404,
            detail=data.get("Error")
        )

    return data