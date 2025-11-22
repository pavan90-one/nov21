require('dotenv').config();
module.exports = {
  port: process.env.PORT || 6000,
  mongoUri: process.env.MONGO_URI
};
