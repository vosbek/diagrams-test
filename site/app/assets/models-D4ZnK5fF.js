var e=`"""What the library owns: tools, the categories they are shelved under, and holds on them."""
from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class Category(Base):
    __tablename__ = "categories"

    id: Mapped[str] = mapped_column(String(32), primary_key=True)
    name: Mapped[str] = mapped_column(String(80))
    # Power tools wear faster and cost more to replace, so they are lent for fewer days.
    max_days: Mapped[int] = mapped_column(Integer, default=7)


class Tool(Base):
    __tablename__ = "tools"

    id: Mapped[str] = mapped_column(String(36), primary_key=True)
    name: Mapped[str] = mapped_column(String(120))
    category_id: Mapped[str] = mapped_column(ForeignKey("categories.id"))
    available: Mapped[bool] = mapped_column(Boolean, default=True)


class Hold(Base):
    """A tool set aside for a loan: while it is held, nobody else can borrow it."""

    __tablename__ = "holds"

    tool_id: Mapped[str] = mapped_column(ForeignKey("tools.id"), primary_key=True)
    loan_ref: Mapped[str] = mapped_column(String(36))
    held_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
`;export{e as default};