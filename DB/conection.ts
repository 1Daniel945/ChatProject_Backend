import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',       
  user: 'root',            
  password: '#Tania945', 
  database: 'db_1',   
  waitForConnections: true,
  connectionLimit: 10,     
  queueLimit: 0            
});


async () => {
  try {
    const connection = await pool.getConnection();
    console.log('✅ Conexión a MySQL establecida correctamente.');
    connection.release();
  } catch (error) {
    console.error('❌ Error al conectar con MySQL:', error);
  }
}

export default pool;
