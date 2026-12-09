import fsSync from 'fs';
import fs from 'fs/promises';
import path from 'path';

const SERVICE_NAMES = [
  'node_modules',
  '.git',
  '.gitignore',
  '.env',
  '.env.development',
  '.env.production',
  '.env.domain',
  'package.json',
  'package-lock.json'
];

function isService(name) {
  return SERVICE_NAMES.includes(name);
}

export function writeFileSync(filePath, text) {
  fsSync.writeFileSync(filePath, text, 'utf-8');
}

export function readFileSync(filePath) {
  return fsSync.readFileSync(filePath, 'utf-8');
}

export function rewriteFileSync(filePath, newText) {
  fsSync.writeFileSync(filePath, newText, 'utf-8');
}

export function clearFileSync(filePath) {
  fsSync.writeFileSync(filePath, '', 'utf-8');
}

export function removeNoiseSync(filePath) {
  const text = fsSync.readFileSync(filePath, 'utf-8');
  let cleanText = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char >= '0' && char <= '9') {
      continue;
    }
    cleanText += char.toLowerCase();
  }
  fsSync.writeFileSync(filePath, cleanText, 'utf-8');
}

export function copyFileSync(fromPath, toPath) {
  fsSync.copyFileSync(fromPath, toPath);
}

export function makeFolderSync(folderPath) {
  fsSync.mkdirSync(folderPath, { recursive: true });
}

export function deleteFolderSync(folderPath) {
  fsSync.rmSync(folderPath, { recursive: true, force: true });
}

export function getAllFilesSync(dirPath = process.cwd()) {
  let filesList = [];
  const items = fsSync.readdirSync(dirPath);

  for (const item of items) {
    if (isService(item)) {
      continue;
    }
    const fullPath = path.join(dirPath, item);
    const stat = fsSync.statSync(fullPath);
    if (stat.isDirectory()) {
      filesList = filesList.concat(getAllFilesSync(fullPath));
    } else {
      filesList.push(fullPath);
    }
  }

  return filesList;
}

export function deleteAllProjectFilesSync(dirPath = process.cwd()) {
  const items = fsSync.readdirSync(dirPath);
  for (const item of items) {
    if (isService(item)) {
      continue;
    }
    const fullPath = path.join(dirPath, item);
    fsSync.rmSync(fullPath, { recursive: true, force: true });
  }
}

export async function writeFileAsync(filePath, text) {
  await fs.writeFile(filePath, text, 'utf-8');
}

export async function readFileAsync(filePath) {
  return await fs.readFile(filePath, 'utf-8');
}

export async function rewriteFileAsync(filePath, newText) {
  await fs.writeFile(filePath, newText, 'utf-8');
}

export async function clearFileAsync(filePath) {
  await fs.writeFile(filePath, '', 'utf-8');
}

export async function removeNoiseAsync(filePath) {
  const text = await fs.readFile(filePath, 'utf-8');
  let cleanText = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char >= '0' && char <= '9') {
      continue;
    }
    cleanText += char.toLowerCase();
  }
  await fs.writeFile(filePath, cleanText, 'utf-8');
}

export async function copyFileAsync(fromPath, toPath) {
  await fs.copyFile(fromPath, toPath);
}

export async function makeFolderAsync(folderPath) {
  await fs.mkdir(folderPath, { recursive: true });
}

export async function deleteFolderAsync(folderPath) {
  await fs.rm(folderPath, { recursive: true, force: true });
}

export async function getAllFilesAsync(dirPath = process.cwd()) {
  let filesList = [];
  const items = await fs.readdir(dirPath);

  for (const item of items) {
    if (isService(item)) {
      continue;
    }
    const fullPath = path.join(dirPath, item);
    const stat = await fs.stat(fullPath);
    if (stat.isDirectory()) {
      filesList = filesList.concat(await getAllFilesAsync(fullPath));
    } else {
      filesList.push(fullPath);
    }
  }

  return filesList;
}

export async function deleteAllProjectFilesAsync(dirPath = process.cwd()) {
  const items = await fs.readdir(dirPath);
  for (const item of items) {
    if (isService(item)) {
      continue;
    }
    const fullPath = path.join(dirPath, item);
    await fs.rm(fullPath, { recursive: true, force: true });
  }
}
