// config/database.js
import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

// Create pool database
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_DATABASE,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: "Z",

  ...(process.env.DB_SSL === "true" && {
    ssl: {
      rejectUnauthorized: false,
    },
  }),
});

// async/await
const promisePool = pool.promise();

// Helper function
export const queryAsync = async (sql, params) => {
  const [rows] = await promisePool.query(sql, params);
  return rows;
};

// Transaction helper
export const withTransaction = async (callback) => {
  const connection = await promisePool.getConnection();
  try {
    await connection.beginTransaction();
    const result = await callback(connection);
    await connection.commit();
    return result;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

export default pool;
// // config/database.js
// import mysql from "mysql2";
// import dotenv from "dotenv";

// dotenv.config();

// // Create pool database
// const pool = mysql.createPool({
//   host: process.env.DB_HOST || "localhost",
//   user: process.env.DB_USER || "root",
//   password: process.env.DB_PASSWORD || "",
//   database: process.env.DB_DATABASE,
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
//   timezone: "Z",
// });

// // async/await
// const promisePool = pool.promise();

// // Helper function
// export const queryAsync = async (sql, params) => {
//   const [rows] = await promisePool.query(sql, params);
//   return rows;
// };

// // Transaction helper
// export const withTransaction = async (callback) => {
//   const connection = await promisePool.getConnection();
//   try {
//     await connection.beginTransaction();
//     const result = await callback(connection);
//     await connection.commit();
//     return result;
//   } catch (error) {
//     await connection.rollback();
//     throw error;
//   } finally {
//     connection.release();
//   }
// };

// export default pool;
