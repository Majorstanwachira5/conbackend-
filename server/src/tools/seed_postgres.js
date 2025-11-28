// Seed a few analytics rows
const pgConf = require('../config/postgres');

async function run(){
  const db = await pgConf.init();
  await db('analytics').insert([
    {event:'visits', value: 120, created_at: new Date()},
    {event:'leads', value: 12, created_at: new Date()},
    {event:'downloads', value: 7, created_at: new Date()}
  ]);
  console.log('Seeded analytics');
  process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1) });
