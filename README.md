# NestJS Kafka 101

A basic NestJS application demonstrating Kafka integration with producer and consumer functionality.

## Features

- 🚀 NestJS application with Kafka microservice
- 📨 Kafka producer to send messages
- 📥 Kafka consumer to receive messages
- 🌐 REST API endpoints for testing
- 🐳 Docker Compose setup for Kafka and Zookeeper
- 🖥️ Kafka UI for monitoring (available at http://localhost:8080)

## Prerequisites

- Node.js (v14 or higher)
- Docker and Docker Compose
- npm or yarn

## Quick Start

### 1. Start Kafka Infrastructure

```bash
# Start Kafka, Zookeeper, and Kafka UI
docker-compose up -d
```

This will start:
- Zookeeper on port 2181
- Kafka on port 9092
- Kafka UI on port 8080

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Application

```bash
# Development mode with hot reload
npm run start:dev

# Or production mode
npm run build
npm run start:prod
```

The application will be available at http://localhost:3000

## API Endpoints

### Health Check
- `GET /` - Welcome message
- `GET /health` - Health status

### Kafka Operations
- `GET /kafka/topics` - List all Kafka topics
- `POST /kafka/test` - Send a test message to 'test-topic'
- `POST /kafka/send` - Send a message to a specific topic
  ```json
  {
    "topic": "my-topic",
    "message": { "key": "value" },
    "key": "optional-message-key"
  }
  ```
- `POST /kafka/send/:topic` - Send a message to a specific topic
  ```json
  {
    "key": "value",
    "another": "data"
  }
  ```

## Testing the Application

### 1. Check if the application is running
```bash
curl http://localhost:3000
```

### 2. Send a test message
```bash
curl -X POST http://localhost:3000/kafka/test
```

### 3. Send a custom message
```bash
curl -X POST http://localhost:3000/kafka/send \
  -H "Content-Type: application/json" \
  -d '{
    "topic": "my-custom-topic",
    "message": {
      "user": "john",
      "action": "login",
      "timestamp": "2024-01-01T00:00:00Z"
    },
    "key": "user-john"
  }'
```

### 4. List topics
```bash
curl http://localhost:3000/kafka/topics
```

## Monitoring

- **Kafka UI**: http://localhost:8080 - Web interface to monitor topics, messages, and consumers
- **Application Logs**: Check the console output for message consumption logs

## Project Structure

```
src/
├── main.ts              # Application entry point with Kafka microservice setup
├── app.module.ts        # Main application module
├── app.controller.ts    # Basic HTTP controller
├── app.service.ts       # Basic service
└── kafka/
    ├── kafka.service.ts # Kafka producer and consumer service
    └── kafka.controller.ts # Kafka REST API endpoints
```

## Configuration

The application is configured to connect to Kafka at `localhost:9092`. You can modify the Kafka configuration in:

- `src/main.ts` - Microservice configuration
- `src/kafka/kafka.service.ts` - Producer/Consumer configuration

## Troubleshooting

### Kafka Connection Issues
1. Ensure Docker Compose is running: `docker-compose ps`
2. Check if Kafka is accessible: `docker-compose logs kafka`
3. Verify the broker address in the configuration

### Application Issues
1. Check application logs for errors
2. Ensure all dependencies are installed: `npm install`
3. Verify TypeScript compilation: `npm run build`

## Cleanup

To stop all services:
```bash
docker-compose down -v
```

This will remove all containers and volumes.

## Next Steps

- Add authentication and authorization
- Implement message serialization/deserialization
- Add error handling and retry mechanisms
- Implement message validation
- Add metrics and monitoring
- Set up multiple consumer groups
- Implement dead letter queues
