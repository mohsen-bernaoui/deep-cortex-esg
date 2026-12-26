// jobs/scheduleRagJob.js
const cron = require('node-cron');
const { runRagCronJob } = require('../api/ragCronJob');

// Schedule to run every day at 3 AM
function scheduleRagJob() {
  cron.schedule('0 3 * * *', async () => {
    console.log('Running RAG cron job at', new Date().toISOString());
    await runRagCronJob();
  }, {
    scheduled: true,
    timezone: "UTC"
  });

  console.log('Scheduled RAG description update for 3 AM daily');
}

module.exports = {
  scheduleRagJob
};