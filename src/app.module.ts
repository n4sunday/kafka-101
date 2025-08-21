import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { KafkaController } from "./kafka/kafka.controller";
import { AppService } from "./app.service";
import { KafkaService } from "./kafka/kafka.service";


@Module({
  imports: [],
  controllers: [AppController, KafkaController],
  providers: [AppService, KafkaService],
})
export class AppModule {}
