#!/usr/bin/env node

import { program } from 'commander';
import { fork } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';
import chalk from 'chalk';
import CFonts from 'cfonts';
import boxen from 'boxen';
import gradient from 'gradient-string';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function showBanner() {
    console.clear();
    CFonts.say('OmniGuard|OS', {
        font: 'block',
        align: 'center',
        colors: ['#00d2ff', '#3a7bd5'],
        background: 'transparent',
        letterSpacing: 1,
        lineHeight: 1,
        space: true,
        maxLength: '0',
        gradient: ['#00d2ff', '#3a7bd5'],
        independentGradient: false,
        transitionGradient: true,
        env: 'node'
    });

    const info = `
${chalk.bold.white('Ecosistema de Inteligencia Operativa y Seguridad IoT')}
${chalk.gray('Arquitectura Hardware-Agnostic + Edge Computing')}

${chalk.cyan('◉')} ${chalk.white('Agente IA Local:')} ${chalk.green('Activo (Moondream2 + Phi-3)')}
${chalk.cyan('◉')} ${chalk.white('Modo Conexión:')} ${chalk.yellow('Off-Grid (Edge)')}
    `;

    console.log(boxen(info, {
        padding: 1,
        margin: { top: 1, bottom: 1, left: 2, right: 2 },
        borderStyle: 'round',
        borderColor: 'cyan',
        align: 'center',
        backgroundColor: '#050505'
    }));
}

program
  .version('1.0.0')
  .description('OmniGuard OS Command Line Interface');

program
  .command('start')
  .description('Inicia el Gateway Edge y el Dashboard Web')
  .action(() => {
    showBanner();
    console.log(gradient(['#00d2ff', '#3a7bd5'])('⚙ Iniciando servicios core de OmniGuard OS...'));
    const serverPath = path.join(rootDir, 'src', 'server.js');
    
    const serverProcess = fork(serverPath);
    
    serverProcess.on('exit', (code) => {
        if(code !== 0) {
            console.log(chalk.red(`\n[!] El proceso del servidor terminó con código ${code}`));
        }
    });
  });

program
  .command('status')
  .description('Muestra el estado de los agentes locales')
  .action(() => {
    showBanner();
    console.log(chalk.yellow('⚡ Estado del Sistema: Esperando interrupciones de hardware (PIR/LPR).'));
  });

program.parse(process.argv);

if (!process.argv.slice(2).length) {
    showBanner();
    program.outputHelp();
}
