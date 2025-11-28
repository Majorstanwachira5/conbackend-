const mongoose = require('mongoose');

module.exports = async function connectMongo(){
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/oohokay';
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
  return mongoose;
}
