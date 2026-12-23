var e=`import os

from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

DATABASE_URL = os.environ.get("DATABASE_URL", "postgresql+psycopg://catalog@catalog-db:5432/catalog")

engine = create_engine(DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)


def get_db():
    session: Session = SessionLocal()
    try:
        yield session
    finally:
        session.close()
`;export{e as default};