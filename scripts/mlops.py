from fastapi import FastAPI
from pydantic import BaseModel
from typing import Dict, Any
import uvicorn

# Import the MLOps system components
from mlops_system import MLOpsSystem

# Initialize MLOps System
mlops = MLOpsSystem(model_path="path/to/model")

# Initialize FastAPI app
app = FastAPI(title="MLOps API", description="Machine Learning Operations API", version="1.0")

# Define input schema for prediction
class PredictionInput(BaseModel):
    data: Dict[str, Any]

# Define input schema for A/B testing results
class ABTestResultInput(BaseModel):
    experiment_id: str
    user_id: str
    outcome: str


### **API Endpoints**
@app.post("/predict")
def get_prediction(input_data: PredictionInput) -> None:
    """Get model predictions."""
    prediction = mlops.model.predict(input_data.data)  # Assuming model has a predict method
    return {"prediction": prediction}

@app.get("/metrics")
def get_metrics() -> None:
    """Retrieve latest model metrics."""
    return {"metrics": mlops.metrics_collector.get_latest_metrics()}

@app.post("/train")
def trigger_retraining() -> None:
    """Trigger model retraining."""
    mlops.run_retraining_cycle()
    return {"message": "Retraining initiated."}

@app.get("/ab-test/{experiment_id}")
def get_ab_test_results(experiment_id: str) -> None:
    """Retrieve results for a given A/B test experiment."""
    experiment = mlops.ab_tester.experiments.get(experiment_id, {})
    return {"experiment": experiment}

@app.post("/ab-test/record")
def record_ab_test_result(result: ABTestResultInput) -> None:
    """Record A/B test result for a user."""
    mlops.record_ab_test_result(result.experiment_id, result.user_id, result.outcome)
    return {"message": "A/B test result recorded."}

@app.get("/")
def home() -> None:
    """API Root"""
    return {"message": "Welcome to the MLOps API!"}


### **Run the API Server**
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)


---

3. Running the API

To start the API, run:

python mlops_api.py

This will launch the server at http://127.0.0.1:8000.


---

4. Testing the API

Once running, you can access:

Swagger UI: http://127.0.0.1:8000/docs (Auto-generated API documentation)

OpenAPI JSON: http://127.0.0.1:8000/openapi.json


You can also test it using cURL:

curl -X 'POST' 'http://127.0.0.1:8000/predict' \
     -H 'Content-Type: application/json' \
     -d '{"data": {"feature1": 5.2, "feature2": 3.8}}'
