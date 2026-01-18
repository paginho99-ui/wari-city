const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },      // Nom du prestataire
  category: { type: String, required: true },  // Ex: Immobilier, Transport, Santé
  city: { type: String, required: true },      // Ex: Man, Abidjan, Bouaké
  phone: { type: String, required: true },     // Numéro WhatsApp
  description: { type: String },
  createdAt: { type: Date, default: Date.now } // Date d'inscription automatique
});

module.exports = mongoose.model('Service', ServiceSchema);