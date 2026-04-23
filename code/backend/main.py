from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import random
from datetime import datetime

app = FastAPI(title="CrypTrade API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class LiquidityPool(BaseModel):
    id: int
    name: str
    token_a: str
    token_b: str
    price: float
    change_24h: float
    liquidity: float
    volume_24h: float
    apr: float

class SwapRequest(BaseModel):
    token_in: str
    token_out: str
    amount_in: float
    slippage_tolerance: float

class SwapResult(BaseModel):
    amount_out: float
    price_impact: float
    minimum_received: float
    gas_estimate: float

class WalletBalance(BaseModel):
    token: str
    balance: float
    usd_value: float

@app.get("/")
async def root():
    return {"message": "CrypTrade API - Decentralized Exchange", "version": "1.0.0"}

@app.get("/health")
async def health():
    return {"status": "healthy"}

@app.get("/api/pools", response_model=List[LiquidityPool])
async def get_pools():
    pools = [
        {"id": 1, "name": "ETH/USDT", "token_a": "ETH", "token_b": "USDT", "price": 2500, "change_24h": 2.5, "liquidity": 5000000, "volume_24h": 12000000, "apr": 12.5},
        {"id": 2, "name": "BTC/USDT", "token_a": "BTC", "token_b": "USDT", "price": 42000, "change_24h": -1.2, "liquidity": 8000000, "volume_24h": 25000000, "apr": 8.3},
        {"id": 3, "name": "SOL/USDT", "token_a": "SOL", "token_b": "USDT", "price": 95, "change_24h": 5.8, "liquidity": 2000000, "volume_24h": 8000000, "apr": 15.2},
        {"id": 4, "name": "AVAX/USDT", "token_a": "AVAX", "token_b": "USDT", "price": 35, "change_24h": 3.2, "liquidity": 1500000, "volume_24h": 5000000, "apr": 18.7},
    ]
    return pools

@app.get("/api/pools/{pool_id}", response_model=LiquidityPool)
async def get_pool(pool_id: int):
    pools = await get_pools()
    for pool in pools:
        if pool["id"] == pool_id:
            return pool
    raise HTTPException(status_code=404, detail="Pool not found")

@app.post("/api/swap", response_model=SwapResult)
async def execute_swap(request: SwapRequest):
    amount_out = request.amount_in * random.uniform(0.95, 1.05)
    price_impact = random.uniform(0.01, 0.5)
    
    return SwapResult(
        amount_out=amount_out,
        price_impact=price_impact,
        minimum_received=amount_out * (1 - request.slippage_tolerance / 100),
        gas_estimate=random.uniform(0.001, 0.01)
    )

@app.get("/api/wallet/balances", response_model=List[WalletBalance])
async def get_wallet_balances():
    return [
        {"token": "ETH", "balance": 2.5, "usd_value": 6250},
        {"token": "USDT", "balance": 10000, "usd_value": 10000},
        {"token": "BTC", "balance": 0.1, "usd_value": 4200},
    ]

@app.post("/api/pools/{pool_id}/add-liquidity")
async def add_liquidity(pool_id: int, amount_a: float, amount_b: float):
    return {
        "message": "Liquidity added successfully",
        "pool_id": pool_id,
        "amount_a": amount_a,
        "amount_b": amount_b,
        "lp_tokens_received": amount_a + amount_b,
        "timestamp": datetime.now().isoformat()
    }

@app.get("/api/market/stats")
async def get_market_stats():
    return {
        "total_liquidity": 16500000,
        "total_volume_24h": 50000000,
        "active_pools": 4,
        "total_users": 125000,
        "transactions_24h": 45000
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
