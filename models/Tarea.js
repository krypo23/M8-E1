const { DataTypes } = require('sequelize');
const {sequelize} = require('../config/db'); // Importamos la instancia de conexión

const Tarea = sequelize.define('Tarea', {
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT
    },
    completada: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    }
});

module.exports = Tarea;