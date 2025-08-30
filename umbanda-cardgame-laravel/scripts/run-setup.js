#!/usr/bin/env node
const { spawn } = require('child_process');
const path = require('path');

const isWin = process.platform === 'win32';
const script = isWin ? 'setup.ps1' : 'setup.sh';
const cwd = path.join(process.cwd(), 'umbanda-cardgame-laravel', 'scripts');

const args = isWin ? ['-ExecutionPolicy','Bypass','-File', script] : ['-eu', script];

const proc = spawn(isWin ? 'powershell' : 'bash', args, { cwd, stdio: 'inherit' });
proc.on('exit', (code) => process.exit(code ?? 0));

