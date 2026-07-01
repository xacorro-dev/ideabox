import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Idea from './models/Idea.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para entender datos en formato JSON y formularios
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir los archivos estáticos de la carpeta 'public' (Nuestro Frontend)
app.use(express.static('public'));

// Conexión a MongoDB Atlas mediante Mongoose
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('¡Conectado exitosamente a MongoDB Atlas!'))
  .catch(err => console.error('Error al conectar a MongoDB:', err));

// RUTA GET: Obtener todas las ideas guardadas
app.get('/api/ideas', async (req, res) => {
  try {
    const ideas = await Idea.find().sort({ createdAt: -1 });
    res.json(ideas);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las ideas' });
  }
});

// RUTA POST: Guardar una nueva idea
app.post('/api/ideas', async (req, res) => {
  try {
    const newIdea = new Idea({ text: req.body.text });
    await newIdea.save();
    res.redirect('/'); // Redirecciona para refrescar la página automáticamente
  } catch (error) {
    res.status(500).json({ error: 'Error al guardar la idea' });
  }
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});