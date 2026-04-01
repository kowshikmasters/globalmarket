#!/usr/bin/env bash
set -euo pipefail

# ── Config (override with env vars) ────────────────────────────────────────────
GCP_PROJECT="${GCP_PROJECT:-your-gcp-project-id}"
GCP_REGION="${GCP_REGION:-us-central1}"
SERVICE_NAME="${SERVICE_NAME:-globalmarket}"
REGISTRY="${GCP_REGION}-docker.pkg.dev/${GCP_PROJECT}/globalmarket"
IMAGE="${REGISTRY}/${SERVICE_NAME}"
TAG="${TAG:-$(git rev-parse --short HEAD 2>/dev/null || echo latest)}"

echo "Building image: ${IMAGE}:${TAG}"
docker build -t "${IMAGE}:${TAG}" -t "${IMAGE}:latest" .

echo "Pushing to Artifact Registry..."
docker push "${IMAGE}:${TAG}"
docker push "${IMAGE}:latest"

echo "Deploying to Cloud Run..."
gcloud run deploy "${SERVICE_NAME}" \
  --image "${IMAGE}:${TAG}" \
  --platform managed \
  --region "${GCP_REGION}" \
  --project "${GCP_PROJECT}" \
  --allow-unauthenticated \
  --port 8080 \
  --set-env-vars "PORT=8080" \
  --update-secrets "DATABASE_URL=globalmarket-db-url:latest,REDIS_URL=globalmarket-redis-url:latest"

echo "Deploy complete."
gcloud run services describe "${SERVICE_NAME}" \
  --region "${GCP_REGION}" \
  --project "${GCP_PROJECT}" \
  --format "value(status.url)"
