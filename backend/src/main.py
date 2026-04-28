from fastapi import FastAPI
from pydantic import BaseModel
from services.headlinr_service import get_news_agent_response
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://localhost:5173",  # your frontend
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class NewsRequest(BaseModel):
    query: str


@app.get("/")
def read_root():
    return {"Hello": "Headlinr"}


@app.post("/get_news")
def read_item(req: NewsRequest):
    return get_news_agent_response(req.query)
