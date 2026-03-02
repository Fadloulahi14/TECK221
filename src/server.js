// src/server.js
require('./config/env');
const app = require('./app');
const { PORT } = require('./config/env');
const prisma = require('./config/db');

const start = async () => {
  try {
    await prisma.$connect();
    console.log('✅ Connexion à la base de données établie');

    app.listen(PORT, () => {
      console.log(`🚀 Serveur TECH 221 démarré sur http://localhost:${PORT}`);
      console.log(`📋 API disponible sur http://localhost:${PORT}/api/v1`);
    });
  } catch (err) {
    console.error('❌ Erreur de démarrage :', err);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  console.log('\n🛑 Serveur arrêté proprement');
  process.exit(0);
});

start();
