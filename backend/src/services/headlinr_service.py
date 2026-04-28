# pip install -qU langchain "langchain[google-genai]"
from langchain.agents import create_agent
from dotenv import load_dotenv
import os
from langchain.tools import tool
from pydantic import BaseModel
from langchain_groq import ChatGroq
import requests
import json

from langchain_core.messages import SystemMessage


load_dotenv()


def normalize_article(raw):
    return {
        "title": raw.get("title", ""),
        "description": raw.get("description", ""),
        "source": raw.get("source_name", ""),
        "url": raw.get("link", ""),
    }


@tool
def fetch_news(user_query: str):
    """
    Fetch top 3 news articles for a query.
    Returns clean structured article data.
    """
    try:
        url = f"https://newsdata.io/api/1/latest?apikey={os.getenv('NEWS_API_KEY')}&q={user_query}&size=5"

        response = requests.get(url, timeout=5)
        # print(response.json())
        if response.status_code != 200:
            return json.dumps([])

        data = response.json()
        articles = data.get("results", [])

        cleaned = [normalize_article(a) for a in articles]
        print(cleaned)
        # return cleaned/
        return json.dumps(cleaned)  # ✅ IMPORTANT
    except Exception:
        return json.dumps([])


llm = ChatGroq(
    model="qwen/qwen3-32b",
    temperature=0,
    max_tokens=None,
    reasoning_format="parsed",
    timeout=None,
    max_retries=2,
    # other params...
)

SYSTEM_PROMPT = SystemMessage(
    content="""
You are a news assistant.

You will receive clean article data from a tool.

Your job:
1. Generate .
2. Summary array should append 3 final lines that concludes all the news related to the query.
3. Return EXACTLY this JSON format:

{
  "query": string,
  "summary": ["summary1", "summary2", "summary3"],
}

Rules:
- DO NOT modify article fields
- DO NOT hallucinate articles
- DO NOT add extra text

"""
)

agent = create_agent(
    llm,
    [fetch_news],
    system_prompt=SYSTEM_PROMPT,
)


def get_news_agent_response(query: str):
    result = agent.invoke({"messages": [{"role": "user", "content": query}]})

    output = result["messages"][-1].content

    return json.loads(output)
