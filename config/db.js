require('dotenv').config();


const {Sequelize} = require('sequelize');

const sequelize = new Sequelize(process.env.DB_M8E1, {logging: false  });

const probarConexion = async () => {
try {
  await sequelize.authenticate();
  console.log('Conexion exitosa');
} catch (error) {
  console.error('imposible conectarse', error);
}
// sequelize.authenticate()
//     .then(() => {
//         console.log('Conexión exitosa a la base de datos');
//     })
//     .catch((error) => {
//         console.error('Error al conectar a la base de datos:', error);
//     });
}
probarConexion();

    module.exports = {
        sequelize
    }