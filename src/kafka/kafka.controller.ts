import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { KafkaService } from './kafka.service';

@Controller('kafka')
export class KafkaController {
  constructor(private readonly kafkaService: KafkaService) {}

  @Post('send')
  async sendMessage(
    @Body() body: { topic: string; message: any; key?: string }
  ) {
    const { topic, message, key } = body;
    return await this.kafkaService.sendMessage(topic, message, key);
  }

  @Post('send/:topic')
  async sendMessageToTopic(
    @Param('topic') topic: string,
    @Body() message: any
  ) {
    return await this.kafkaService.sendMessage(topic, message);
  }

  @Get('topics')
  async getTopics() {
    const topics = await this.kafkaService.getTopics();
    return { topics };
  }

  @Post('test')
  async testKafka() {
    const testMessage = {
      id: Date.now(),
      message: 'Hello from NestJS Kafka!',
      timestamp: new Date().toISOString(),
    };
    
    return await this.kafkaService.sendMessage('test-topic', testMessage, 'test-key');
  }
}
