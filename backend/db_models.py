from sqlalchemy import Column, BigInteger, Float, Integer, String, TIMESTAMP, text

from sqlalchemy.orm import declarative_base

Base = declarative_base()


class TransactionDB(Base):
    __tablename__ = "transactions"
    id = Column(BigInteger, primary_key=True, autoincrement=True)
    transaction_time = Column(Float, nullable=False)
    amount = Column(Float, nullable=False)

    V1 = Column("V1", Float)
    V2 = Column("V2", Float)
    V3 = Column("V3", Float)
    V4 = Column("V4", Float)
    V5 = Column("V5", Float)
    V6 = Column("V6", Float)
    V7 = Column("V7", Float)
    V8 = Column("V8", Float)
    V9 = Column("V9", Float)
    V10 = Column("V10", Float)
    V11 = Column("V11", Float)
    V12 = Column("V12", Float)
    V13 = Column("V13", Float)
    V14 = Column("V14", Float)
    V15 = Column("V15", Float)
    V16 = Column("V16", Float)
    V17 = Column("V17", Float)
    V18 = Column("V18", Float)
    V19 = Column("V19", Float)
    V20 = Column("V20", Float)
    V21 = Column("V21", Float)
    V22 = Column("V22", Float)
    V23 = Column("V23", Float)
    V24 = Column("V24", Float)
    V25 = Column("V25", Float)
    V26 = Column("V26", Float)
    V27 = Column("V27", Float)
    V28 = Column("V28", Float)

    prediction = Column(Integer, nullable=False)
    fraud_probability = Column(Float, nullable=False)
    risk_level = Column(String(20), nullable=False)

    created_at = Column(TIMESTAMP, server_default=text("CURRENT_TIMESTAMP"))
