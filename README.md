# ShopNow Poly-Orchestrator

A DevOps benchmarking project deploying the same 3-tier e-commerce application (Frontend, Backend API, Redis, Postgres) to both **Amazon ECS (Fargate)** and **Amazon EKS** to compare container orchestration platforms.

## Architecture

The app has four services:
- **Frontend** — Node.js server (port 3000)
- **Backend** — Python/Flask API (port 5000)
- **Redis** — Session cache (port 6379)
- **Postgres** — Primary database (port 5432)

## What Was Demonstrated

**ECS (Fargate):** Containerized app on Fargate with Cloud Map service discovery, two frontend instances for load balancing, and auto-recovery when a task is killed.

**EKS (Kubernetes):** Same app via Kubernetes Deployments and Services, AWS Load Balancer auto-provisioned, CoreDNS for internal discovery, and auto-recovery when a pod is killed.

## Infrastructure (Terraform)

VPC with public and private subnets across 2 AZs, NAT Gateway, ECS Cluster (Fargate), and EKS Cluster (v1.30) with 2x t3.medium worker nodes.
