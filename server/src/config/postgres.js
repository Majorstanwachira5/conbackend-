const knex = require('knex');

let db = null;

module.exports = {
  init: async function(){
    if (db) return db;
    db = knex({
      client: 'pg',
      connection: {
        host: process.env.PG_HOST || '127.0.0.1',
        port: Number(process.env.PG_PORT || 5432),
        user: process.env.PG_USER || 'oohokay',
        password: process.env.PG_PASSWORD || 'oohokay_pass',
        database: process.env.PG_DATABASE || 'oohokay_db'
      },
      pool: { min: 0, max: 10 }
    });
    // verify connection
    await db.raw('SELECT 1+1 AS result');
    module.exports.db = db;
    return db;
  },
  getDB: function(){ return db; }
};
