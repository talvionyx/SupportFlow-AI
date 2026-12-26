
# SupportFlow AI

### Enterprise AI Customer Support & Conversation Orchestration Platform

<p align="center">
  <strong>Intelligent conversations. Automated workflows. Seamless human handoffs.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/License-Apache%202.0-blue.svg" alt="Apache 2.0 License" />
  <img src="https://img.shields.io/badge/Node.js-Backend-green.svg" alt="Node.js" />
  <img src="https://img.shields.io/badge/TypeScript-Language-blue.svg" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React-Frontend-61DAFB.svg" alt="React" />
  <img src="https://img.shields.io/badge/AWS-Cloud-orange.svg" alt="AWS" />
  <img src="https://img.shields.io/badge/MCP-Integration-purple.svg" alt="MCP" />
  <img src="https://img.shields.io/badge/Status-In%20Development-yellow.svg" alt="Development Status" />
</p>

---

## Overview

SupportFlow AI is an enterprise-oriented AI customer support and conversation orchestration platform designed to bring automated customer interactions, intelligent workflows, and human support together in one unified system.

The platform provides a centralized conversation management engine that coordinates AI-powered customer interactions, manages conversation state, processes messages, and enables seamless transitions between AI assistants and human agents.

Beyond traditional chatbot functionality, SupportFlow AI aims to provide an extensible automation platform with visual workflow orchestration, AI-powered lead capture, automated knowledge management, and Model Context Protocol (MCP) integrations.

The goal is to help businesses automate repetitive support operations while maintaining reliable, context-aware customer experiences.


## Project Overview

<p align="center">
  <img src=".github/images/SupportFlow%20AI%20README%20Overview.png"
       alt="SupportFlow AI README Overview"
       width="100%" />
</p>

<p align="center">
  <img src=".github/images/SupportFlow%20AI%20Platform%20Overview.png"
       alt="SupportFlow AI Platform Overview"
       width="100%" />
</p>

<p align="center">
  <img src=".github/images/SupportFlow%20AI%20Documentation%20Overview.png"
       alt="SupportFlow AI Documentation Overview"
       width="100%" />
</p>

## Screenshots

### 1. Customer Support Portal

![Customer Support Portal](.github/images/1.png)

### 2. Agent Dashboard

![Agent Dashboard](.github/images/2.png)

### 3. Conversation Management

![Conversation Management](.github/images/3.png)

### 4. Workflow Builder

![Workflow Builder](.github/images/4.png)

### 5. AI Lead Capture

![AI Lead Capture](.github/images/5.png)


![README Overview](.github/images/readme-overview.png)

![Platform Overview](.github/images/platform-overview.png)

![Documentation Overview](.github/images/documentation-overview.png)


### Why SupportFlow AI?

Traditional customer support platforms often separate AI chatbots, workflow automation, lead management, and human-agent operations into disconnected systems.

SupportFlow AI brings these capabilities together through a centralized architecture.

| Challenge | Architectural Approach |
|---|---|
| Conversation state management | Centralized state machine |
| Conflicting conversation ownership | Conditional state updates |
| Duplicate messages | Idempotent message processing |
| Message ordering | Amazon SQS FIFO |
| Concurrent updates | Optimistic locking |
| AI-to-human transitions | Controlled handoff orchestration |
| Real-time communication | WebSockets |
| External system integrations | MCP |
| Repetitive support operations | Automated workflows |
| Knowledge management | AI-generated help center |

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
  - [Conversation Management Engine](#1-conversation-management-engine)
  - [AI-Powered Customer Support](#2-ai-powered-customer-support)
  - [Visual Workflow Builder](#3-visual-workflow-builder)
  - [AI Lead Capture](#4-ai-lead-capture)
  - [AI-Generated Help Center](#5-ai-generated-help-center)
  - [Connect Any MCP Server](#6-connect-any-mcp-server)
  - [Human Agent Handoff](#7-human-agent-handoff)
  - [Real-Time Agent Dashboard](#8-real-time-agent-dashboard)
- [System Architecture](#system-architecture)
- [Conversation Lifecycle](#conversation-lifecycle)
- [Technology Stack](#technology-stack)
- [Screenshots](#screenshots)
- [API Reference](#api-reference)
- [Engineering Principles](#engineering-principles)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Configuration](#environment-configuration)
- [Testing](#testing)
- [Security](#security)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Key Features

SupportFlow AI is designed as a modular customer support platform combining AI automation, conversation management, and extensible business integrations.

### 1. Conversation Management Engine

A centralized engine responsible for coordinating the complete conversation lifecycle.

**Capabilities:**

- Create and manage customer conversations.
- Maintain conversation state and history.
- Coordinate AI and human-agent ownership.
- Process incoming and outgoing messages.
- Manage conversation assignments.
- Support controlled AI-to-human handoffs.
- Prevent conflicting conversation updates.
- Handle duplicate message events.
- Coordinate asynchronous message processing.

**Engineering focus:**

- State machine architecture.
- Idempotency.
- Optimistic locking.
- Concurrency control.
- Reliable asynchronous processing.

### 2. AI-Powered Customer Support

An intelligent customer support assistant designed to understand customer questions and generate relevant responses using business knowledge and connected AI services.

**Capabilities:**

- AI-generated customer responses.
- Context-aware conversation history.
- Knowledge-based answers.
- Automated customer assistance.
- Conversation summarization.
- Escalation to human agents.
- Integration with external AI services.

**AI integration:**

- Amazon Bedrock.
- Extensible AI model architecture.
- Context-aware prompt orchestration.

### 3. Visual Workflow Builder

A visual automation environment for designing, managing, and executing customer support workflows.

The Workflow Builder is intended to allow businesses to create automation processes without implementing every interaction manually.

**Capabilities:**

- Visual workflow creation.
- Drag-and-drop workflow components.
- Conditional branching and decision logic.
- Multi-step automation.
- AI response actions.
- Human-agent handoff actions.
- External API actions.
- Workflow execution monitoring.
- Workflow testing and validation.

**Example workflow:**

```text
Customer Message
       |
       v
Intent Detection
       |
       v
Is Human Support Required?
       |
   +---+---+
   |       |
  No      Yes
   |       |
   v       v
AI Reply  Agent Handoff
   |       |
   +---+---+
       |
       v
Conversation Update
```

### 4. AI Lead Capture

Transform customer conversations into structured lead information.

AI Lead Capture is designed to identify potential business opportunities while customers interact with the support assistant.

**Capabilities:**

- Capture customer names and contact information.
- Identify potential sales opportunities.
- Extract company and business information.
- Generate AI-powered lead summaries.
- Identify customer interests and requirements.
- Organize captured lead information.
- Preserve conversation context.
- Support future CRM integrations.

**Example:**

```text
Customer Conversation
        |
        v
AI Information Extraction
        |
        v
Lead Qualification
        |
        v
Structured Lead Profile
        |
        v
CRM Integration
```

### 5. AI-Generated Help Center

An AI-powered knowledge management system designed to transform company documentation and knowledge sources into searchable customer-facing help content.

**Capabilities:**

- Generate FAQ suggestions from knowledge sources.
- Create AI-generated help articles.
- Organize content into categories.
- Review and edit generated articles.
- Publish customer-facing documentation.
- Search knowledge base content.
- Connect help center content to the AI assistant.
- Improve customer self-service.

**Example workflow:**

```text
Business Documentation
        |
        v
AI Content Processing
        |
        v
Article Generation
        |
        v
Review and Approval
        |
        v
Published Help Center
        |
        v
AI Customer Support
```

### 6. Connect Any MCP Server

Extend AI capabilities through the Model Context Protocol (MCP).

MCP integrations are intended to allow AI agents to discover and use authorized tools exposed by compatible external MCP servers.

**Capabilities:**

- Connect compatible MCP servers.
- Discover available tools and capabilities.
- Register external integrations.
- Allow AI agents to invoke authorized tools.
- Retrieve information from external services.
- Connect internal APIs and business systems.
- Manage tool execution.
- Handle integration errors and timeouts.
- Apply configurable tool permissions.

**Integration architecture:**

```text
SupportFlow AI
      |
      v
AI Orchestration Engine
      |
      v
MCP Client
      |
      +------------------+
      |                  |
      v                  v
  MCP Server A       MCP Server B
      |                  |
      v                  v
 External Tools      Business APIs
```

The MCP integration layer is designed to provide an extensible connection between AI agents and external business systems.

### 7. Human Agent Handoff

Transfer conversations from AI assistants to human agents without losing important customer context.

**Capabilities:**

- Context-aware escalation.
- Explicit conversation ownership.
- Conversation history preservation.
- Agent assignment.
- Controlled conversation state transitions.
- Prevention of conflicting AI and agent responses.
- Support for agent availability management.

### 8. Real-Time Agent Dashboard

A centralized workspace for human agents to monitor and manage customer conversations.

**Capabilities:**

- View active conversations.
- Monitor AI-handled conversations.
- Accept escalated conversations.
- Review customer message history.
- Send customer responses.
- Track conversation status.
- Monitor conversation ownership.
- Receive real-time updates.

---

## System Architecture

SupportFlow AI follows a modular, event-driven architecture designed to support reliable conversation processing and extensible AI integrations.

### High-Level Architecture

```mermaid
flowchart TB
    Customer[Customer]
    Agent[Human Agent]

    subgraph Frontend
        Portal[Customer Support Portal]
        Dashboard[Agent Dashboard]
        Builder[Workflow Builder]
    end

    subgraph Backend
        API[Node.js API]
        Engine[Conversation Management Engine]
        Workflow[Workflow Engine]
        MCP[MCP Integration Layer]
        Lead[AI Lead Capture]
        Knowledge[Help Center Service]
    end

    subgraph AWS
        DB[(DynamoDB)]
        Queue[SQS FIFO]
        Bedrock[Amazon Bedrock]
        WS[WebSockets]
    end

    Customer --> Portal
    Agent --> Dashboard

    Portal --> API
    Dashboard --> API
    Builder --> API

    API --> Engine
    Engine --> Workflow
    Engine --> Queue
    Engine --> DB
    Engine --> Bedrock
    Engine --> WS

    Workflow --> MCP
    Workflow --> Lead
    Workflow --> Knowledge

    WS --> Dashboard
    WS --> Portal
```

### Architectural Components

| Component | Responsibility |
|---|---|
| Customer Portal | Customer-facing communication interface |
| Agent Dashboard | Human-agent conversation management |
| Backend API | Application endpoints and business logic |
| Conversation Engine | State, ownership, and message coordination |
| Workflow Engine | Workflow execution and orchestration |
| MCP Layer | External tool and service integrations |
| Lead Capture | Structured lead extraction |
| Help Center | Knowledge management |
| DynamoDB | Persistent application data |
| SQS FIFO | Ordered asynchronous message processing |
| Amazon Bedrock | AI model integration |
| WebSockets | Real-time communication |

---

## Conversation Lifecycle

The conversation management engine uses a controlled lifecycle to coordinate AI and human interactions.

### Conversation States

| State | Description |
|---|---|
| `NEW` | Conversation created |
| `AI_ACTIVE` | AI assistant handles the conversation |
| `WAITING_FOR_AGENT` | Human assistance requested |
| `AGENT_ACTIVE` | Human agent owns the conversation |
| `CLOSED` | Conversation completed |

### State Transition Diagram

```mermaid
stateDiagram-v2
    [*] --> NEW

    NEW --> AI_ACTIVE

    AI_ACTIVE --> WAITING_FOR_AGENT: Escalation
    WAITING_FOR_AGENT --> AGENT_ACTIVE: Agent accepts

    AGENT_ACTIVE --> AI_ACTIVE: Return to AI

    AI_ACTIVE --> CLOSED
    AGENT_ACTIVE --> CLOSED

    CLOSED --> [*]
```

### Reliability Considerations

- Validate conversation state transitions.
- Prevent multiple agents from claiming the same conversation.
- Use idempotency keys to handle duplicate events.
- Preserve message ordering.
- Handle concurrent conversation updates.
- Keep AI and human-agent ownership consistent.

---

## Technology Stack

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Backend runtime |
| TypeScript | Application development |
| Express | REST API framework |

### Frontend

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Frontend development |
| WebSockets | Real-time updates |

### Data & Messaging

| Technology | Purpose |
|---|---|
| Amazon DynamoDB | NoSQL persistence |
| Amazon SQS FIFO | Ordered message processing |

### AI & Integrations

| Technology | Purpose |
|---|---|
| Amazon Bedrock | Foundation model integration |
| MCP | External AI tool integrations |
| Amazon Connect | Contact center integration |
| Amazon Lex | Conversational AI integration |

### Cloud & Infrastructure

| Technology | Purpose |
|---|---|
| AWS | Cloud infrastructure |
| Docker | Containerization |
| Terraform | Infrastructure as Code |
| GitHub Actions | CI/CD automation |

---

## Screenshots

The following locations are reserved for screenshots of the SupportFlow AI application.

Replace the image paths with actual screenshots as the corresponding interfaces become available.

### Customer Support Portal

The customer-facing interface for AI-powered conversations.

![Customer Support Portal](.github/images/customer-support-portal.png)

### Agent Dashboard

A centralized workspace for human agents to manage customer conversations.

![Agent Dashboard](.github/images/agent-dashboard.png)

### Conversation Management

Conversation history, ownership, lifecycle, and AI-to-human handoff management.

![Conversation Management](.github/images/conversation-management.png)

### Workflow Builder

A visual environment for creating automated customer support workflows.

![Workflow Builder](.github/images/workflow-builder.png)

### AI Lead Capture

Structured customer lead information and AI-generated lead summaries.

![AI Lead Capture](.github/images/ai-lead-capture.png)

### AI-Generated Help Center

AI-generated knowledge articles, FAQ management, and searchable documentation.

![AI Help Center](.github/images/ai-help-center.png)

### MCP Server Integrations

Configuration and management of external MCP server connections.

![MCP Integrations](.github/images/mcp-integrations.png)

---

## API Reference

The following endpoints represent a proposed API organization for the platform. They are reference designs, not a declaration that these routes are already implemented.

### Conversations

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/conversations` | Create conversation |
| GET | `/api/conversations` | List conversations |
| GET | `/api/conversations/:id` | Get conversation |
| PATCH | `/api/conversations/:id` | Update conversation |
| POST | `/api/conversations/:id/messages` | Send message |
| POST | `/api/conversations/:id/handoff` | Request human handoff |
| POST | `/api/conversations/:id/close` | Close conversation |

### Workflows

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/workflows` | List workflows |
| POST | `/api/workflows` | Create workflow |
| GET | `/api/workflows/:id` | Get workflow |
| PUT | `/api/workflows/:id` | Update workflow |
| POST | `/api/workflows/:id/execute` | Execute workflow |

### Lead Capture

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/leads` | List leads |
| POST | `/api/leads` | Create lead |
| GET | `/api/leads/:id` | Get lead |
| PATCH | `/api/leads/:id` | Update lead |

### Help Center

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/help-center/articles` | List articles |
| POST | `/api/help-center/articles` | Create article |
| POST | `/api/help-center/generate` | Generate AI article |
| GET | `/api/help-center/search` | Search articles |

### MCP Integrations

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/mcp/servers` | List MCP servers |
| POST | `/api/mcp/servers` | Register MCP server |
| GET | `/api/mcp/servers/:id/tools` | Discover available tools |
| DELETE | `/api/mcp/servers/:id` | Remove MCP server |

---

## Engineering Principles

SupportFlow AI emphasizes reliability, modularity, and maintainability.

### Idempotency

Prevent duplicate message processing and ensure repeated events do not produce unintended operations.

### Concurrency Control

Use optimistic locking and conditional updates to protect shared conversation state.

### Event-Driven Processing

Use asynchronous processing to separate message ingestion from downstream operations.

### Message Ordering

Use FIFO message processing where ordering and message-group consistency are required.

### Modular Architecture

Separate conversation management, AI orchestration, workflow execution, and integrations into independent components.

### Extensibility

Use MCP and modular service interfaces to support future external integrations.

### Observability

Plan for structured logging, monitoring, tracing, and operational metrics.

---

## Project Structure

The following is an illustrative target structure. Adapt it to the actual repository as implementation progresses.

```text
supportflow-ai/
│
├── backend/
│   ├── src/
│   │   ├── api/
│   │   ├── conversations/
│   │   ├── workflows/
│   │   ├── agents/
│   │   ├── leads/
│   │   ├── help-center/
│   │   ├── mcp/
│   │   ├── ai/
│   │   ├── messaging/
│   │   ├── infrastructure/
│   │   └── index.ts
│   │
│   ├── tests/
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── dashboard/
│   │   ├── conversations/
│   │   ├── workflows/
│   │   ├── leads/
│   │   ├── help-center/
│   │   └── integrations/
│   │
│   └── package.json
│
├── infrastructure/
│   ├── terraform/
│   └── docker/
│
├── docs/
│   ├── architecture.md
│   └── api-reference.md
│
├── .github/
│   └── images/
│
├── .gitignore
├── LICENSE
└── README.md
```

---

## Getting Started

### Prerequisites

Install the following tools before running the application:

- Node.js (LTS)
- npm
- Git
- AWS account for AWS service integrations
- AWS CLI
- Docker (optional for local containerized development)
- Terraform (for infrastructure deployment)

### 1. Clone the Repository

```powershell
git clone https://github.com/YOUR_USERNAME/supportflow-ai.git

cd supportflow-ai
```

### 2. Install Backend Dependencies

```powershell
cd backend

npm install
```

### 3. Configure Backend Environment

Create a `.env` file using the configuration template provided by the backend.

Example configuration:

```env
NODE_ENV=development
PORT=8000

AWS_REGION=us-east-1

DYNAMODB_TABLE_PREFIX=supportflow
SQS_QUEUE_URL=

BEDROCK_MODEL_ID=

JWT_SECRET=replace_with_a_secure_secret

LOG_LEVEL=debug
```

Use secure values for secrets and never commit `.env` files.

### 4. Start the Backend

Use the development script defined in the backend `package.json`.

For example, if configured with a development script:

```powershell
npm run dev
```

### 5. Install Frontend Dependencies

Open another PowerShell terminal:

```powershell
cd frontend

npm install
```

### 6. Start the Frontend

Use the development script configured in the frontend `package.json`.

For example:

```powershell
npm run dev
```

The frontend and backend addresses depend on the actual application configuration.

---

## Environment Configuration

SupportFlow AI uses environment-based configuration to separate application settings from source code.

| Variable | Description |
|---|---|
| `NODE_ENV` | Application environment |
| `PORT` | Backend server port |
| `AWS_REGION` | AWS deployment region |
| `DYNAMODB_TABLE_PREFIX` | DynamoDB table prefix |
| `SQS_QUEUE_URL` | SQS FIFO queue URL |
| `BEDROCK_MODEL_ID` | Amazon Bedrock model identifier |
| `JWT_SECRET` | Authentication signing secret |
| `LOG_LEVEL` | Application logging level |

Additional variables may be required as integrations are implemented.

---

## Testing

Testing is an important part of ensuring reliable conversation processing.

Planned testing areas include:

### Unit Testing

- Conversation state transitions.
- Message processing.
- Workflow execution.
- Lead extraction.
- MCP integration logic.

### Integration Testing

- REST API behavior.
- DynamoDB operations.
- SQS message processing.
- AI service integration.
- External tool execution.

### Reliability Testing

- Duplicate event handling.
- Concurrent conversation updates.
- Message ordering.
- Agent ownership conflicts.
- Retry and failure handling.

### End-to-End Testing

- Customer conversation creation.
- AI response generation.
- Human-agent handoff.
- Workflow execution.
- Lead capture.
- Help center interactions.

---

## Security

Security is a core consideration for an enterprise customer support platform.

Key security areas include:

- Authentication and authorization.
- Role-based access control.
- Secure API endpoints.
- Environment-based secrets management.
- Input validation.
- Secure MCP server configuration.
- Authorized external tool execution.
- Protection of customer conversation data.
- Audit logging.
- Secure communication using HTTPS.

External integrations should follow least-privilege access principles.

---

## Roadmap

SupportFlow AI is being developed incrementally, prioritizing conversation reliability, AI-powered support, and extensible automation.

### Phase 1 — Core Platform

- [ ] Node.js and TypeScript backend
- [ ] REST API foundation
- [ ] Conversation management engine
- [ ] Conversation lifecycle state machine
- [ ] DynamoDB persistence
- [ ] Amazon SQS FIFO integration
- [ ] Idempotent message handling
- [ ] Optimistic locking
- [ ] Initial automated tests

### Phase 2 — AI Support & Human Handoff

- [ ] Amazon Bedrock integration
- [ ] AI-powered customer responses
- [ ] Conversation context management
- [ ] Human-agent escalation
- [ ] Agent assignment and ownership
- [ ] Conversation history preservation
- [ ] WebSocket communication
- [ ] React-based agent dashboard

### Phase 3 — Workflow Automation

- [ ] Visual Workflow Builder
- [ ] Drag-and-drop workflow editor
- [ ] Conditional branching
- [ ] Workflow execution engine
- [ ] Multi-step automation
- [ ] Workflow testing and monitoring
- [ ] AI-powered workflow actions

### Phase 4 — AI Business Capabilities

- [ ] AI Lead Capture
- [ ] Lead qualification
- [ ] AI-generated lead summaries
- [ ] AI-Generated Help Center
- [ ] Automated FAQ generation
- [ ] Knowledge base search
- [ ] AI-powered documentation generation
- [ ] Customer-facing help center

### Phase 5 — MCP & Enterprise Integrations

- [ ] MCP client integration
- [ ] MCP server registration
- [ ] MCP tool discovery
- [ ] Authorized external tool execution
- [ ] Amazon Connect integration
- [ ] Amazon Lex integration
- [ ] CRM integrations
- [ ] External messaging channels

### Phase 6 — Production Readiness

- [ ] Docker-based deployment
- [ ] Terraform infrastructure
- [ ] GitHub Actions CI/CD
- [ ] Monitoring and observability
- [ ] Structured logging
- [ ] Load and performance testing
- [ ] Security hardening
- [ ] Audit logs
- [ ] Production deployment documentation

The roadmap is subject to change as the project evolves.

---

## Contributing

Contributions, suggestions, and discussions are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Add or update tests.
5. Submit a pull request.

Please keep contributions modular, maintainable, and consistent with the project's architecture.

---

## License

SupportFlow AI follows an open-core distribution model.

The open-source core is distributed under the **Apache License 2.0**. Additional enterprise functionality may be distributed under separate licensing terms where applicable.

See the repository's existing `LICENSE` file for the applicable license terms.

---

## Project Status

**SupportFlow AI — In Development**

The project focuses on building a reliable, extensible AI customer support platform with conversation orchestration, intelligent automation, and enterprise integrations.

<p align="center">
  <strong>SupportFlow AI</strong><br/>
  Intelligent Customer Support & Conversation Orchestration
  <br/><br/>
  Built with Node.js, TypeScript, React, and AWS.
</p>
