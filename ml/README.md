# Krishit AI — Future Machine Learning Integration Roadmap

> **Important Scientific Transparency Notice:**
> No dedicated trained CNN disease classification model is active in this release. Currently, Krishit AI runs **Gemini Multimodal Preliminary Visual Screening** (`backend/ai/cropScreeningService.ts`), which is intentionally separated from future trained classification pipelines.

## Planned Architecture
- **Primary Candidate:** `MobileNetV2` (transfer learning for low-latency deployment and mobile/edge compatibility).
- **Comparison Baseline:** `EfficientNetB0` (evaluated on identical splits to compare macro-F1 vs. inference latency).

## Dataset & Provenance Protocol
1. **Initial Research Dataset:** PlantVillage subset covering the 10 active classes:
   - Tomato: Healthy, Early Blight, Late Blight, Bacterial Spot, Leaf Mold
   - Potato: Healthy, Early Blight, Late Blight
   - Bell Pepper: Healthy, Bacterial Spot
2. **License & Provenance Audit:** Verify dataset licensing, remove duplicate/augmented leakage before splitting.
3. **Strict Data Splits:** Stratified `70% Train / 15% Validation / 15% Test` grouped by plant/source to prevent data leakage.
4. **Independent Field-Image Evaluation:** Benchmark trained checkpoints on real-world farm photographs (variable daylight, soil background, shadows) rather than laboratory plain-background leaves alone.

## Required Evaluation Metrics Before Deployment
Every trained model version registered in `ModelVersions` must record:
- Per-class **Precision** and **Recall**
- Macro and weighted **F1 Score**
- Full **Confusion Matrix**
- **Independent Field-Image Test Accuracy & Calibration (ECE)**

## Separation of Concerns
When trained models are ready, expose them via an independent inference service (e.g., FastAPI / TensorFlow Serving / ONNX Runtime) and surface their predictions alongside—never disguised as—Gemini multimodal explanations.
