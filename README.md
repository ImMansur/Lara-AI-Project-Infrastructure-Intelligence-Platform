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
- **Microsoft Azure:** Azure OpenAI model deployments, Azure Key Vault secrets, Log Analytics workspaces, and App Services.
- **Amazon Web Services (AWS):** GPU node clusters, EKS orchestration, CloudWatch logs, and S3 datasets.
- **Google Cloud Platform (GCP):** Cloud SQL storage, Cloud Run deployments, GKE instances, and BigQuery analytics pipelines.

---

## 🔌 Planned & Existing Integrations
Lara acts as a centralized brain by connecting with key enterprise systems.

### Core Active Connections:
- **Collaboration & Docs:** Microsoft Teams (Microsoft Graph transcripts), Outlook, SharePoint, OneDrive, Confluence.
- **Task & Git Ops:** Jira, GitHub, Azure DevOps.
- **Monitoring & Security:** Azure Monitor, AWS CloudWatch, Google Cloud Logs, Azure Key Vault.

### Upcoming Roadmap Integrations:
- **Microsoft Copilot:** Direct conversational integration.
- **ServiceNow:** Auto-escalation of risks and compliance tickets.
- **Multi-channel Slack & Teams Notification Routing:** Push daily stand-up summaries and operational spend alerts directly to channels.

---

For a detailed walkthrough, refer to the frontend documentation:
👉 **[frontend/README.md](file:///c:/Users/ASUS/Desktop/Buildr/frontend/README.md)**
