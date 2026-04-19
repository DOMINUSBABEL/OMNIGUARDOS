import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';
import open from 'open';
import chalk from 'chalk';
import { simulateAgentReasoning } from './agent/simulated_agent.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

const PORT = process.env.PORT || 3000;

// Servir archivos estáticos del dashboard
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.json());

// API Endpoints
app.get('/api/status', (req, res) => {
  res.json({ status: 'online', hardware: 'Edge Gateway (Simulado)', models: ['Moondream2 (Vision)', 'Phi-3 (Logic)'] });
});

app.post('/api/trigger', async (req, res) => {
    // Simular un trigger desde una cámara/sensor
    const { source } = req.body;
    console.log(chalk.yellow(`\n[SENSOR] Movimiento detectado en: ${source}`));
    io.emit('log', { type: 'sensor', message: `Movimiento detectado en: ${source}` });
    
    res.json({ message: 'Trigger recibido, iniciando razonamiento agéntico.' });

    // Ejecutar agente local
    const agentResult = await simulateAgentReasoning(source, io);
    
    if (agentResult.action === 'alert') {
        io.emit('alert', agentResult);
    }
});


io.on('connection', (socket) => {
  console.log(chalk.green('Dashboard web conectado.'));
  socket.emit('log', { type: 'system', message: 'Conectado al Edge Gateway Local.' });

  socket.on('manual_trigger', (data) => {
    console.log(chalk.blue(`Trigger manual desde el dashboard para: ${data.source}`));
  });
});

httpServer.listen(PORT, async () => {
  console.log(chalk.green(`\nServidor OmniGuard OS corriendo en http://localhost:${PORT}`));
  console.log(chalk.gray('Presiona Ctrl+C para detener.'));
  
  // Abrir el navegador automáticamente
  try {
      await open(`http://localhost:${PORT}`);
  } catch (err) {
      console.log('No se pudo abrir el navegador automáticamente.');
  }
});
