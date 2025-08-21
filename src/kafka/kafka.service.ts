import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { Client, ClientKafka, Transport } from '@nestjs/microservices';
import { Kafka } from 'kafkajs';

@Injectable()
export class KafkaService implements OnModuleInit, OnModuleDestroy {
  @Client({
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId: 'nestjs-kafka-producer',
        brokers: ['localhost:29092'],
      },
      producer: {
        allowAutoTopicCreation: true,
      },
    },
  })
  private client: ClientKafka;

  private kafka: Kafka;
  private producer: any;
  private consumer: any;

  async onModuleInit() {
    await this.client.connect();
    
    // Create Kafka instance
    this.kafka = new Kafka({
      clientId: 'nestjs-kafka-app',
      brokers: ['localhost:29092'],
    });

    // Create producer
    this.producer = this.kafka.producer();
    await this.producer.connect();

    // Create consumer
    this.consumer = this.kafka.consumer({ groupId: 'nestjs-kafka-consumer' });
    await this.consumer.connect();
    
    // Subscribe to topics
    await this.consumer.subscribe({ topic: 'test-topic', fromBeginning: true });
    
    // Start consuming messages
    await this.consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        console.log('Received message:', {
          topic,
          partition,
          offset: message.offset,
          key: message.key?.toString(),
          value: message.value?.toString(),
        });
      },
    });
  }

  async onModuleDestroy() {
    await this.producer?.disconnect();
    await this.consumer?.disconnect();
    await this.client?.close();
  }

  async sendMessage(topic: string, message: any, key?: string) {
    try {
      await this.producer.send({
        topic,
        messages: [
          {
            key: key || 'default-key',
            value: JSON.stringify(message),
          },
        ],
      });
      console.log(`Message sent to topic ${topic}:`, message);
      return { success: true, message: 'Message sent successfully' };
    } catch (error) {
      console.error('Error sending message:', error);
      return { success: false, error: error.message };
    }
  }

  async getTopics() {
    try {
      const admin = this.kafka.admin();
      await admin.connect();
      const metadata = await admin.fetchTopicMetadata();
      await admin.disconnect();
      return metadata.topics.map(topic => topic.name);
    } catch (error) {
      console.error('Error fetching topics:', error);
      return [];
    }
  }
}
