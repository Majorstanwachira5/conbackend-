// Simple runner to apply SQL migrations in ./migrations to Postgres using knex config
const fs = require('fs');
const path = require('path');
const pgConf = require('../config/postgres');

async function run(){
  const db = await pgConf.init();
  const migrationsDir = path.join(__dirname,'..','migrations');
  const files = fs.readdirSync(migrationsDir).filter(f=>f.endsWith('.sql')).sort();
  for (const f of files){
    const sql = fs.readFileSync(path.join(migrationsDir,f),'utf8');
    console.log('Running', f);
    await db.raw(sql);
  }
  console.log('Migrations applied');
  process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1) });
