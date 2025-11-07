# AI Kanban Board

Full-stack project using React + Node.js + MongoDB + Kafka + WebSockets.

## Run locally

### 1. Start infrastructure

```bash
docker-compose up -d
```

### 2. Start backend

```bash
cd server
npm install
npm start
```

### 3. Start frontend

```bash
cd client
npm install
npm run dev
```

Visit: http://localhost:5173

---

Real-time Kanban board with WebSocket synchronization and Kafka event streaming.
