import os from 'os';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

function showOsInfo() {
  const info = {
    platform: os.platform(),
    freeMemory: os.freemem(),
    homeDir: os.homedir(),
    userName: os.userInfo().username,
    networkInterfaces: os.networkInterfaces()
  };

  console.log('Платформа:', info.platform);
  console.log('Свободная память (байт):', info.freeMemory);
  console.log('Главная директория:', info.homeDir);
  console.log('Имя пользователя:', info.userName);
  console.log('Сетевые интерфейсы:', info.networkInterfaces);
  return info;
}

function isFreeMemoryMoreThan4Gb() {
  const freeGb = os.freemem() / 1024 / 1024 / 1024;
  return freeGb > 4;
}

function runByMode() {
  const mode = process.env.MODE;
  if (mode === 'admin') {
    showOsInfo();
  } else {
    console.log('Доступ запрещен. Нужен режим admin.');
  }
}

// Проверка
console.log('Свободной памяти больше 4 ГБ:', isFreeMemoryMoreThan4Gb());
runByMode();
