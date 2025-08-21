const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

// Add timeout to prevent hanging requests
const axiosConfig = {
  timeout: 15000, // 15 seconds
  headers: {
    'Content-Type': 'application/json'
  }
};

async function testKafka() {
  console.log('🧪 Testing NestJS Kafka 101 Application...\n');

  try {
    // Test 0: Basic connectivity
    console.log('0. Testing basic connectivity...');
    const rootResponse = await axios.get(`${BASE_URL}/`, axiosConfig);
    console.log('✅ Root endpoint responded:', rootResponse.data);

    // Test 1: Health check
    console.log('\n1. Testing health check...');
    const healthResponse = await axios.get(`${BASE_URL}/health`, axiosConfig);
    console.log('✅ Health check passed:', healthResponse.data);

    // Test 2: List topics first
    console.log('\n2. Testing topic listing...');
    const topicsResponse = await axios.get(`${BASE_URL}/kafka/topics`, axiosConfig);
    console.log('✅ Topics retrieved:', topicsResponse.data);

    // Test 3: Send test message
    console.log('\n3. Testing Kafka message sending...');
    const testResponse = await axios.post(`${BASE_URL}/kafka/test`, {}, axiosConfig);
    console.log('✅ Test message sent:', testResponse.data);

    // Test 4: Send custom message to user-events topic
    console.log('\n4. Testing custom message to user-events topic...');
    const customMessage = {
      topic: 'user-events',
      message: {
        userId: 123,
        event: 'user_login',
        timestamp: new Date().toISOString(),
        metadata: {
          ip: '192.168.1.1',
          userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      },
      key: 'user-123'
    };
    
    const customResponse = await axios.post(`${BASE_URL}/kafka/send`, customMessage, axiosConfig);
    console.log('✅ Custom message sent:', customResponse.data);

    // Test 5: Send message to test-topic using the topic parameter endpoint
    console.log('\n5. Testing message to test-topic via URL parameter...');
    const testTopicMessage = {
      message: 'Hello from test-kafka.js!',
      timestamp: new Date().toISOString(),
      source: 'test-script'
    };
    
    const testTopicResponse = await axios.post(`${BASE_URL}/kafka/send/test-topic`, testTopicMessage, axiosConfig);
    console.log('✅ Test topic message sent:', testTopicResponse.data);

    // Test 6: Verify topics again to see if any new ones were created
    console.log('\n6. Verifying topics after sending messages...');
    const finalTopicsResponse = await axios.get(`${BASE_URL}/kafka/topics`, axiosConfig);
    console.log('✅ Final topics list:', finalTopicsResponse.data);

    console.log('\n🎉 All tests passed! Your Kafka setup is working correctly.');
    console.log('\n📊 You can monitor your Kafka cluster at: http://localhost:8080');
    console.log('🔍 Check the application logs to see consumed messages.');
    console.log('\n📝 Test Summary:');
    console.log('   - Basic connectivity: ✅');
    console.log('   - Health check: ✅');
    console.log('   - Topic listing: ✅');
    console.log('   - Test message: ✅');
    console.log('   - Custom message: ✅');
    console.log('   - Topic parameter message: ✅');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.error('💡 Connection refused. Make sure:');
      console.error('   - NestJS application is running: npm run start:dev');
      console.error('   - Application is accessible at: http://localhost:3000');
    } else if (error.code === 'ETIMEDOUT') {
      console.error('💡 Request timed out. Check if:');
      console.error('   - Kafka is running: docker-compose ps');
      console.error('   - Application is responding');
      console.error('   - Try increasing timeout in axiosConfig');
    } else if (error.response) {
      console.error('💡 HTTP Error:', error.response.status, error.response.statusText);
      console.error('Response data:', error.response.data);
    } else {
      console.error('💡 Unexpected error. Check:');
      console.error('   - Docker Compose is running: docker-compose up -d');
      console.error('   - Application is running: npm run start:dev');
      console.error('   - Kafka is accessible on localhost:9092');
    }
    
    console.log('\n🔧 Troubleshooting steps:');
    console.log('   1. Check if Docker Compose is running: docker-compose ps');
    console.log('   2. Check if NestJS app is running: npm run start:dev');
    console.log('   3. Test manually: curl http://localhost:3000');
    console.log('   4. Check logs: docker-compose logs kafka-broker');
    
    process.exit(1);
  }
}

// Run the test
testKafka();
