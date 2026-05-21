import os
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from orchestrator import AgentOrchestrator

app = FastAPI(
    title="Forge AI Agent Services",
    description="Microservice managing planning, code synthesis, testing, and deployment orchestration.",
    version="1.0.0"
)

orchestrator = AgentOrchestrator()

class GenerationRequest(BaseModel):
    prompt: str
    model: str = "claude-3-5"

class QueryVectorRequest(BaseModel):
    query: str

@app.post("/api/v1/generate")
def generate_project(payload: GenerationRequest):
    if not payload.prompt.strip():
        raise HTTPException(status_code=400, detail="User prompt cannot be empty")
    
    try:
        result = orchestrator.run_pipeline(payload.prompt)
        return {
            "status": "success",
            "prompt": payload.prompt,
            "model_used": payload.model,
            "pipeline_logs": result["logs"],
            "live_url": result["live_url"]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/v1/query-vector")
def query_vector(payload: QueryVectorRequest):
    try:
        matched_template = orchestrator.rag.query_templates(payload.query)
        return {
            "query": payload.query,
            "matched_template": matched_template
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "forge-ai-services"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
