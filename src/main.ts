import { NestFactory } from "@nestjs/core";

import { MicroserviceOptions, Transport } from "@nestjs/microservices";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Create Kafka microservice
  const microservice = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        brokers: ["localhost:29092"],
      },
      consumer: {
        groupId: "nestjs-kafka-consumer",
      },
    },
  });

  await app.startAllMicroservices();
  await app.listen(3000);

  console.log("Application is running on: http://localhost:3000");
  console.log("Kafka microservice is connected");
}
bootstrap();
