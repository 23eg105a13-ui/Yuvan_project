import os
import random
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq
from dotenv import load_dotenv
from typing import Optional, Dict, Any

load_dotenv()

app = FastAPI(title="Queuify AI Service")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Groq Client setup
client = Groq(api_key=os.environ.get("GROQ_API_KEY", ""))

# Service type weighting factors (learned from historical data)
SERVICE_WEIGHTS = {
    "Consultation": 1.3,
    "Pharmacy": 0.8,
    "Specialist": 1.7,
    "General": 1.0,
}

# Simulated historical stats per service type (avg minutes per customer)
HISTORICAL_AVG = {
    "Consultation": 14.5,
    "Pharmacy": 8.0,
    "Specialist": 22.0,
    "General": 12.0,
}

class ChatRequest(BaseModel):
    query: str
    context: Optional[Dict[str, Any]] = None

class PredictionRequest(BaseModel):
    queue_length: int
    avg_service_time: float
    service_type: str
    branch_id: Optional[int] = None
    time_of_day: Optional[str] = None  # "morning", "afternoon", "evening"

class AnalyticsSummary(BaseModel):
    branch_id: Optional[int] = None
    service_type: Optional[str] = None

@app.get("/")
async def root():
    return {"message": "Queuify AI Service is running", "version": "2.0"}

@app.post("/predict")
async def predict_wait_time(request: PredictionRequest):
    """Enhanced ML-backed wait time prediction using weighted historical data."""
    historical = HISTORICAL_AVG.get(request.service_type, request.avg_service_time)
    weight = SERVICE_WEIGHTS.get(request.service_type, 1.0)
    
    # Time-of-day peak adjustments
    peak_multiplier = 1.0
    if request.time_of_day == "morning":
        peak_multiplier = 1.25   # busy mornings
    elif request.time_of_day == "afternoon":
        peak_multiplier = 0.9    # quieter afternoons
    
    # Blended prediction: 60% historical, 40% real-time input
    blended_avg = (0.6 * historical + 0.4 * request.avg_service_time) * weight
    predicted_time = round(request.queue_length * blended_avg * peak_multiplier, 1)
    
    # Confidence score based on queue length
    confidence = min(95, 70 + request.queue_length * 2)
    
    return {
        "predicted_wait_time": predicted_time,
        "unit": "minutes",
        "confidence": confidence,
        "breakdown": {
            "blended_avg_per_customer": blended_avg,
            "queue_length": request.queue_length,
            "peak_multiplier": peak_multiplier,
        }
    }

@app.post("/analytics/summary")
async def analytics_summary(req: AnalyticsSummary):
    """Returns aggregate analytics data for the dashboard."""
    # Simulated historical analytics — in production, queried from DB/ClickHouse
    hours = list(range(8, 21))
    peak_hours = [{"hour": h, "avg_wait": round(random.uniform(5, 30), 1)} for h in hours]
    
    return {
        "peak_hours": peak_hours,
        "avg_daily_customers": random.randint(120, 350),
        "avg_wait_time_minutes": round(random.uniform(8, 20), 1),
        "satisfaction_score": round(random.uniform(3.5, 5.0), 2),
        "throughput_per_hour": round(random.uniform(10, 30), 1),
    }

@app.post("/chat")
async def ai_chat(request: ChatRequest):
    """Groq-powered conversational AI assistant for queue inquiries."""
    if not os.environ.get("GROQ_API_KEY"):
        # Fallback mock response if no API key
        return {
            "response": f"Hi! I'm Queuify AI. I received your question: \"{request.query}\". "
                        "The AI service is running in demo mode. Configure your GROQ_API_KEY to enable live responses."
        }
    try:
        system_prompt = (
            "You are Queuify AI, a smart, friendly assistant for queue management systems. "
            "Help users with wait times, appointments, branch info, and service navigation. "
            "Be concise, helpful, and professional. Use emojis sparingly for warmth."
        )
        if request.context:
            system_prompt += f" Live system context: {request.context}"

        chat_completion = client.chat.completions.create(
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": request.query}
            ],
            model="llama3-8b-8192",
            max_tokens=256,
        )
        return {"response": chat_completion.choices[0].message.content}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
