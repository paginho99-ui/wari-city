require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();

// --- CONFIGURATION SÉCURISÉE ---
app.use(helmet()); 
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '25mb' }));

// --- CONNEXION DB (NETTOYÉE) ---
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/wari-city';

// Note: Plus besoin de useNewUrlParser ou useUnifiedTopology dans les nouvelles versions
mongoose.connect(MONGO_URI)
    .then(() => console.log("💎 MOTEUR WARI-CITY : CONNECTÉ À MONGODB ATLAS"))
    .catch(err => console.error("❌ ERREUR CONNEXION DB :", err.message));

// --- MODÈLE DE DONNÉES ---
const ServiceSchema = new mongoose.Schema({
    nomPrestataire: { type: String, required: true },
    description: String,
    categorie: String,
    ville: String,
    quartier: String,
    prix: Number,
    whatsapp: String,
    imageUrl: String,
    estPayé: { type: Boolean, default: false },
    proprietaireEmail: String,
    vueCompteur: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});

const Service = mongoose.model('Service', ServiceSchema);

// --- ROUTES ---
app.get('/api/explorer', async (req, res) => {
    try {
        const resultats = await Service.find({ estPayé: true }).sort({ createdAt: -1 });
        res.json(resultats);
    } catch (e) { res.status(500).json({ error: "Erreur moteur" }); }
});

app.post('/api/publier', async (req, res) => {
    try {
        const s = new Service(req.body);
        await s.save();
        res.status(201).json(s);
    } catch (e) { res.status(400).json({ error: "Erreur de publication" }); }
});

app.get('/api/mes-services/:email', async (req, res) => {
    const services = await Service.find({ proprietaireEmail: req.params.email });
    res.json(services);
});

// --- DÉMARRAGE ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 WARI-CITY ENGINE ACTIF SUR LE PORT : ${PORT}`);
});