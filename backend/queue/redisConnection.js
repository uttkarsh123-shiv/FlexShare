const { Redis } = require('ioredis');
const logger = require('../utils/logger');

let redisInstance = null;

const getRedisConnection = () => {
  if (!redisInstance) {
    redisInstance = new Redis(process.env.REDIS_URL || 'redis://localhost:6379', {
      maxRetriesPerRequest: null, 
      enableReadyCheck: false,  
    });
    redisInstance.on('connect', () => logger.log('Redis connected'));
    redisInstance.on('ready', () => logger.log('Redis ready'));
    redisInstance.on('reconnecting', () => logger.warn('Redis reconnecting...'));
    redisInstance.on('error', (err) => logger.error('Redis error:', err.message));;
  }
  return redisInstance;
};

const closeRedisConnection = async () => {
  if (redisInstance) {
    await redisInstance.quit();
    redisInstance = null;
  }
};

module.exports = { getRedisConnection, closeRedisConnection };
