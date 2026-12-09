const { Queue } = require('bullmq');
const { getRedisConnection } = require('./redisConnection');

const conversionQueue = new Queue('file-conversion', {
  connection: getRedisConnection(),
  defaultJobOptions: {
    attempts: 3,
    backoff: { type: 'exponential', delay: 5000 }, // 5s, 10s, 20s — gives worker time to wake up on free tier
    removeOnComplete: { age: 3600 },
    removeOnFail: { age: 86400 },
    timeout: 120000, // 2 min per attempt — if worker is awake, any conversion finishes well within this
  },
});

module.exports = conversionQueue;
