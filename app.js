const express = require("express");
const app = express();
const Tarea = require("./models/Tarea.js");
const { sequelize } = require("./config/db.js");
express.urlencoded({ extended: true });
app.use(express.json());


// 1. Traer todas las Tareas
app.get('/tareas', async (req, res) => {
    try {
        const tareas = await Tarea.findAll();
        res.json(tareas); 
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener las tareas' });
    }
});

// 2. Obtener una Tarea por  id
app.get('/tareas/:id', async (req, res) => {
    try {
        const tarea = await Tarea.findByPk(req.params.id);
        if (!tarea) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        }
        res.json(tarea);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener la tarea' });
    }
});

// 3. Crear una Tarea 
app.post('/tareas', async (req, res) => {
    try {
        console.log("el req.body:", req.body);
        const nuevaTarea = await Tarea.create(req.body);
        res.status(201).json(nuevaTarea);
    } catch (error) {
        res.status(500).json({ error: 'Error al crear la tarea' });
    }
});

// 4. Actualizar una Tarea 
app.put('/tareas/:id', async (req, res) => {
    try {
        const [filasAfectadas] = await Tarea.update(req.body, {
            where: { id: req.params.id }
        });
        
        if (filasAfectadas === 0) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        }
        res.status(200).json({ mensaje: 'Tarea actualizada' });
    } catch (error) {
        res.status(500).json({ error: 'Error al actualizar la tarea' });
    }
});

// 5. Eliminar una Tarea
app.delete('/tareas/:id', async (req, res) => {
    try {
        const filasAfectadas = await Tarea.destroy({
            where: { id: req.params.id }
        });
        
        if (filasAfectadas === 0) {
            return res.status(404).json({ error: 'Tarea no encontrada' });
        }
        res.status(204).send(); 
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar la tarea' });
    }
});

// fin de lo enPoint

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
    try {
        
        await sequelize.sync(); 
        console.log('Base de datos sincronizada.');
        
        app.listen(PORT, () => console.log(` Servidor corriendo en http://localhost:${PORT}`));
    } catch (error) {
        console.error('hubo un error al iniciar:', error);
    }
};

iniciarServidor();