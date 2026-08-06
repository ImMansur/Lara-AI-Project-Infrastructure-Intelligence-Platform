# Lara — AI Project & Infrastructure Intelligence Platform

Welcome to the Lara workspace (formerly Buildr). 

Lara is an enterprise-grade solution designed to unify project management intelligence and AI infrastructure governance into a single integrated platform. Rather than functioning as a passive project tracker, Lara acts as the enterprise intelligence layer—or the Digital Project Brain—continuously capturing, connecting, and enriching information generated throughout the project delivery lifecycle.

The application source code, configuration files, and assets are located inside the directory:
👉 **[frontend](file:///c:/Users/ASUS/Desktop/Buildr/frontend)**

---

## 🚀 Quick Start (Install & Run)

To run the application, navigate to the `frontend` folder and use **Bun** (recommended) or **npm**:

```bash
# 1. Navigate to the project directory
cd frontend

# 2. Install dependencies
bun install   # or: npm install

# 3. Start the development server
bun run dev   # or: npm run dev
```

The application will start at: **http://localhost:3000**

---

## 📁 Workspace Layout

- **`frontend/`**: The main React full-stack application built using TanStack Start, Tailwind CSS v4, and Radix UI.
- **`TerraDeploy/`**: Multi-cloud infrastructure automation and orchestration platform leveraging Terraform.
- **`Buildr-AI-Platform-Architecture-v1.0.pdf`**: Design specification and solution architecture document.

---

## ☁️ Multi-Cloud AI Infrastructure Governance
Lara is designed for a fully **multi-cloud** ecosystem. By referencing infrastructure blueprints and state configurations managed by **TerraDeploy**, Lara tracks and governs AI deployments, model instances, and operational costs across three primary cloud providers:
- **Microsoft Azure:** Azure OpenAI model deployments, Azure AI Foundry, Azure Key Vault secrets, Log Analytics workspaces, and App Services.
- **Amazon Web Services (AWS):** AWS Bedrock endpoints, GPU node clusters, EKS orchestration, CloudWatch logs, and S3 datasets.
- **Google Cloud Platform (GCP):** Google Vertex AI models, Cloud SQL storage, Cloud Run deployments, GKE instances, and BigQuery analytics pipelines.

---

## 🔌 Platform Integrations

- **Active Connections:** Microsoft Teams (Graph transcript sync), Outlook emails, SharePoint, Confluence, OneDrive, Jira, GitHub, and Azure DevOps.
- **Upcoming Roadmap Integrations:** Microsoft Copilot (direct conversational integration), ServiceNow (risk ticketing automation), and multi-channel notification routing to Slack/Teams channels.

---

## 📋 The Seven Core Capabilities (From Design Architecture)

Lara bridges enterprise collaboration systems, project management tools, and cloud AI services through seven core capabilities:

1. **Intelligent Knowledge Graph:** Integrates and maps relationships between projects, sprints, tasks, people, meetings, decisions, and model deployments.
2. **AI Project Assistant:** A conversational assistant that understands the organization's project context to answer grounded queries (e.g., *"What decisions were made during Sprint 8?"*).
3. **Meeting Intelligence:** Automatically processes meeting transcripts to extract action items, contextual decisions, and key summaries.
4. **Smart Task Intelligence:** Predicts delays, detects duplicate tickets across Jira/Azure DevOps, and maps blocker dependencies.
5. **AI Report Generation:** Automatically generates daily stand-ups, risk registers, and steering committee decks.
6. **Project Intelligence Dashboard:** Role-specific dashboards presenting metrics for C-suite executive, PM, developer, and IT operations teams.
7. **AI Infrastructure & Resource Management:** Single pane of glass managing multi-cloud AI infrastructure across **Microsoft Azure**, **AWS**, and **GCP**. Provides unified governance for Azure OpenAI, AWS Bedrock, and Google Vertex AI, tracking model deployment topologies, token costs, quota utilization, and automated API key lifecycle rotation.
   - *Planned AI Infrastructure Integrations:* Anthropic Claude API monitoring, Databricks Unity Catalog, Snowflake Cortex AI, OpenAI Platform telemetry, and automated multi-cloud cost guardrails.

---

For a detailed walkthrough, refer to the frontend documentation:
👉 **[frontend/README.md](file:///c:/Users/ASUS/Desktop/Buildr/frontend/README.md)**
