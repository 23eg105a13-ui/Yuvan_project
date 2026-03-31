# How to Run Queuify

This project is a microservices-based application with a React frontend, Spring Boot backend services, and a FastAPI AI service.

## Prerequisites
- Docker & Docker Compose
- Java 17 + Maven
- Node.js (v18+)
- Python 3.9+

---

## 1. Infrastructure (Database, Cache, Messaging)
The project uses MySQL, Redis, and Kafka. Start these using Docker Compose:

```bash
docker-compose up -d
```
Verify the containers are running: `docker ps`

---

## 2. Backend Services (Java / Spring Boot)
The backend consists of multiple microservices managed by a parent Maven project in the `backend/` directory.

### Build all services
Navigate to the `backend/` directory and run:
```bash
mvn clean install
```

### Run Services
You can run each service individually from its respective directory:
- **Auth Service**: `cd backend/auth-service && mvn spring-boot:run` (Port 8081)
- **Queue Service**: `cd backend/queue-service && mvn spring-boot:run` (Port 8082)
- **Notification Service**: `cd backend/notification-service && mvn spring-boot:run` (Port 8083)

---

## 3. AI Service (Python / FastAPI)
The AI service provides prediction and chat capabilities.

### Setup
1. Navigate to `backend/ai-service/`.
2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows use: venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### Run Service
```bash
python app/main.py
```
The service will be available at `http://localhost:8000`.

> [!NOTE]
> Ensure you have a `GROQ_API_KEY` environment variable set if you want to use the chat functionality.

---

## 4. Frontend (React / Vite)
The frontend is a React application built with Vite and Tailwind CSS.

### Setup
1. Navigate to the `frontend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```

### Run Development Server
```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

---

## Summary of Ports
- **Frontend**: 5173
- **AI Service**: 8000
- **Auth Service**: 8081
- **Queue Service**: 8082
- **Notification Service**: 8083
- **MySQL**: 3306
- **Redis**: 6379
- **Kafka**: 9092
