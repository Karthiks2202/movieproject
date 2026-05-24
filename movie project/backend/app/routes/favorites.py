from fastapi import APIRouter

router = APIRouter()

@router.post("/favorites")
def add_favorite():

    return {
        "message": "Favorite added"
    }

@router.get("/favorites")
def get_favorites():

    return {
        "favorites": []
    }

@router.delete("/favorites/{movie_id}")
def delete_favorite(movie_id: str):

    return {
        "message": f"{movie_id} removed"
    }