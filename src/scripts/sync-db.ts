import "dotenv"
import sequelize from '../utils/db'; // or require('./db')
import "../utils/models/user"

(async () => {
  try {
    await sequelize.authenticate();   // ✅ check connection
    console.log('✅ Database connected');

    await sequelize.sync();           // ✅ create tables if not exist
    console.log('✅ Models synchronized with database');
  } catch (err) {
    console.error('❌ Unable to connect to the database:', err);
  }
})();
