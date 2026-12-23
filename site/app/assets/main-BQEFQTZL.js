var e=`"""The catalog: every tool the library lends, and whether it is on the shelf."""
import uuid

from fastapi import Depends, FastAPI, HTTPException
from pydantic import BaseModel
from sqlalchemy import delete, insert, select, update
from sqlalchemy.orm import Session

from .db import get_db
from .models import Category, Hold, Tool

app = FastAPI(title="Toolshed catalog")


class ToolOut(BaseModel):
    id: str
    name: str
    category: str
    available: bool


class NewTool(BaseModel):
    name: str
    category: str


class HoldIn(BaseModel):
    tool_id: str
    loan_ref: str


def to_out(tool: Tool) -> ToolOut:
    return ToolOut(id=tool.id, name=tool.name, category=tool.category_id, available=tool.available)


@app.get("/tools")
def list_tools(category: str | None = None, db: Session = Depends(get_db)) -> list[ToolOut]:
    query = select(Tool).order_by(Tool.name)
    if category:
        query = query.where(Tool.category_id == category)
    return [to_out(t) for t in db.scalars(query)]


@app.get("/tools/{tool_id}")
def get_tool(tool_id: str, db: Session = Depends(get_db)) -> ToolOut:
    tool = db.get(Tool, tool_id)
    if tool is None:
        raise HTTPException(status_code=404, detail="no such tool")
    return to_out(tool)


@app.post("/tools", status_code=201)
def add_tool(body: NewTool, db: Session = Depends(get_db)) -> ToolOut:
    if db.get(Category, body.category) is None:
        raise HTTPException(status_code=400, detail="unknown category")
    tool_id = str(uuid.uuid4())
    db.execute(insert(Tool).values(id=tool_id, name=body.name, category_id=body.category, available=True))
    db.commit()
    return to_out(db.get(Tool, tool_id))


@app.post("/holds", status_code=201)
def hold_tool(body: HoldIn, db: Session = Depends(get_db)) -> dict:
    """Sets a tool aside for a loan. Two members asking for the same tool: the second gets 409."""
    tool = db.get(Tool, body.tool_id)
    if tool is None:
        raise HTTPException(status_code=404, detail="no such tool")
    if not tool.available:
        raise HTTPException(status_code=409, detail="already out on loan")
    db.execute(update(Tool).where(Tool.id == tool.id).values(available=False))
    db.execute(insert(Hold).values(tool_id=tool.id, loan_ref=body.loan_ref))
    db.commit()
    return {"tool_id": tool.id, "category": tool.category_id}


@app.delete("/holds/{tool_id}", status_code=204)
def release_tool(tool_id: str, db: Session = Depends(get_db)) -> None:
    """The tool is back on the shelf."""
    db.execute(delete(Hold).where(Hold.tool_id == tool_id))
    db.execute(update(Tool).where(Tool.id == tool_id).values(available=True))
    db.commit()


@app.get("/healthz")
def health() -> dict:
    return {"ok": True}
`;export{e as default};