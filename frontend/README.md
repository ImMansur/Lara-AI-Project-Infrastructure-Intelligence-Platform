# Lara — AI Project & Infrastructure Intelligence Platform

Lara (formerly Buildr) is an enterprise-grade AI project management and intelligence platform designed to centralize project knowledge, extract key insights using AI, and simplify operational decision-making. 

Lara acts as the enterprise intelligence layer—or the Digital Project Brain—continuously capturing, connecting, and enriching information generated throughout the project delivery lifecycle.

---

## ⚡ Technical Stack

- **Framework:** [TanStack Start](https://tanstack.com/router/v1/docs/start/overview) (Full-stack React with Server-Side Rendering (SSR) & file-based routing)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & [Radix UI](https://www.radix-ui.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Package Manager:** [Bun](https://bun.sh/) (configured via `bunfig.toml` and standard lockfiles)
- **Development Tooling:** Vite, TypeScript, ESLint, and Prettier

---

## ☁️ Multi-Cloud AI Infrastructure Governance

Lara supports governance of AI nodes, deployments, and pipelines across a unified **multi-cloud** topology. By referencing state files and infrastructure automation configurations managed by **TerraDeploy**, Lara provides monitoring and cost tracking across:
- **Microsoft Azure:** Centralized Azure OpenAI resource deployments, Azure AI Foundry, Azure Key Vault credential management, AKS, and Log Analytics.
- **Amazon Web Services (AWS):** AWS Bedrock endpoints, EC2/GPU clusters, EKS deployments, S3 buckets, and CloudWatch log groups.
- **Google Cloud Platform (GCP):** Google Vertex AI models, Cloud SQL, GKE nodes, Google Cloud Storage buckets, and project-level logging sinks.

---

## 🔌 Platform Integrations

- **Active Connections:** Microsoft Teams (Graph transcript sync), Outlook emails, SharePoint, Confluence, OneDrive, Jira, GitHub, and Azure DevOps.
- **Upcoming Roadmap Integrations:** Microsoft Copilot (direct conversational integration), ServiceNow (risk ticketing automation), and multi-channel notification routing to Slack/Teams channels.

---

## 📋 The Seven Core Capabilities (From Design Architecture)

Lara bridges enterprise collaboration systems, project management tools, and cloud AI services through seven core capabilities:

### 1. 🕸️ Intelligent Knowledge Graph
- Creates a centralized semantic representation of enterprise knowledge by continuously discovering entities and their relationships from connected systems.
- Tracks connections between: *Projects, Clients, Teams, Employees, Tasks, Risks, Decisions, and AI Resources*.

### 2. 💬 AI Project Assistant
- A conversational AI assistant that understands the organization's project context to answer grounded queries (e.g., *"What is blocking Project Alpha?"* or *"Summarize yesterday's architecture meeting"*).
- Uses Large Language Models, Retrieval-Augmented Generation (RAG), and the Knowledge Graph to answer project-related questions using verified enterprise knowledge rather than generic AI responses.

### 3. 🎙️ Meeting Intelligence
- Automatically processes Teams and Outlook meetings, capturing speech transcripts to extract summaries, contextual decisions, and action items with owners and deadlines.
- Automatically pushes extracted entities into the Knowledge Graph.

### 4. 🎫 Smart Task Intelligence
- Provides intelligent task management rather than simple tracking.
- Features automated duplicate task detection across Jira & Azure DevOps, maps task dependency chains, recommends task priorities based on risk, and predicts sprint delay metrics.

### 5. 📄 AI Report Generation
- Instantly generates executive-ready project reports from live enterprise data.
- Generates Steering Committee Reports, Daily Stand-Ups, Sprint Reviews, and Risk Registers in PDF, Word, or PowerPoint formats.

### 6. 📊 Project Intelligence Dashboard
- Interactive role-specific dashboards:
  - **Executive Dashboard:** Portfolio health, revenue, and delivery trend metrics.
  - **Project Dashboard:** Sprint progress, burn-down, and blocker dependencies.
  - **Team Dashboard:** Capacity, workloads, and velocity levels.
  - **AI Dashboard:** Token usage, model performance, and cost analytics.

### 7. ☁️ AI Infrastructure & Resource Management
- Centralizes governance and operational monitoring of enterprise AI infrastructure, providing a single pane of glass across **Microsoft Azure**, **Amazon Web Services (AWS)**, and **Google Cloud Platform (GCP)**.
- Manages Azure OpenAI, AWS Bedrock, and Google Vertex AI resource topologies, model deployments, API key rotation policies, quota limits, and token usage costs.
- **Planned AI Infrastructure Integrations:** Anthropic Claude API monitoring, Databricks Unity Catalog, Snowflake Cortex AI, OpenAI Platform telemetry, and automated multi-cloud cost guardrails.

---

## 🚀 Getting Started

### Prerequisites

- **Bun** (Recommended): Version `1.0` or higher. Visit [bun.sh](https://bun.sh) to install.
- **Node.js** (Alternative): Version `18.x` or higher.

---

### 📥 Installation

1. Navigate to the project directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   bun install   # or: npm install
   ```

---

### 💻 Running the App

#### 1. Development Mode
Start the development server with hot-reloading:
```bash
bun run dev   # or: npm run dev
```
The application will be available at: **[http://localhost:3000](http://localhost:3000)**

#### 2. Production Build
Build the application for production deployment:
```bash
bun run build   # or: npm run build
```

#### 3. Preview Production Build
Preview the generated production build locally:
```bash
bun run preview   # or: npm run preview
```

---

## 📁 Project Structure

```text
frontend/
├── public/              # Static public assets
├── src/
│   ├── components/      # UI components & Layouts
│   │   ├── ui/          # Radix UI primitives
│   │   ├── projects/    # Component modules for project metrics
│   │   └── buildr-logo  # Reusable Lara logo branding (BuildrLogo component)
│   ├── hooks/           # Custom React hooks
│   ├── lib/             # Helper libraries & utility functions (e.g. cn)
│   ├── routes/          # File-based routes (TanStack Start)
│   │   ├── __root.tsx   # Root shell, styling, layout & routing outlet
│   │   ├── index.tsx    # Sign-in page ("/")
│   │   ├── dashboard.tsx# Interactive project management dashboard ("/dashboard")
│   │   └── project.$projectId.tsx # Workspace details tabs ("/project/:projectId")
│   ├── server.ts        # Server entry point
│   ├── start.ts         # Client entry point
│   └── styles.css       # Core styling & Tailwind v4 layers
├── tsconfig.json        # TypeScript configuration
├── vite.config.ts       # Vite bundler & TanStack Start config
└── package.json         # Scripts and project dependencies
```

> [!NOTE]
> This project uses **file-based routing** handled by TanStack Router. The routes are mapped to files located in `src/routes/` and are compiled into `src/routeTree.gen.ts` automatically during development.

---

## 🔍 Troubleshooting: Windows PowerShell script execution error

If you get an error like:
> _File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system._

You can resolve this in one of three ways:

### Solution A: Use Bun (Recommended)
Since this project is configured to use Bun, running Bun commands directly avoids this PowerShell script issue entirely:
```bash
bun install
bun run dev
```

### Solution B: Bypass using `.cmd` explicitly
Directly run the CMD version of `npm`, which is not blocked by the PowerShell script execution policy:
```powershell
npm.cmd install
npm.cmd run dev
```

### Solution C: Change the PowerShell execution policy
Allow running local scripts for your user account by running this command in your PowerShell terminal:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
