import { loadData } from './modules/dataLoader.js';
import { sortStringsIgnoreSpaces } from './modules/stringSort.js';
import { makeFolderAsync, writeFileAsync } from './modules/fileSystem.js';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

async function main() {
  const result = await loadData(USERS_URL);

  if (result.error) {
    console.log('Ошибка загрузки:', result.error.message);
    return;
  }

  const users = result.data;
  const names = users.map((user) => user.name);
  const emails = users.map((user) => user.email);

  const sortedNames = sortStringsIgnoreSpaces(names);

  // Сопоставляем отсортированные имена с почтами
  const nameToEmail = new Map();
  for (const user of users) {
    nameToEmail.set(user.name, user.email);
  }
  const sortedEmails = sortedNames.map((name) => nameToEmail.get(name) || '');

  await makeFolderAsync('users');
  await writeFileAsync('users/names.txt', sortedNames.join('\n'));
  await writeFileAsync('users/emails.txt', sortedEmails.join('\n'));

  console.log('Готово. Создана папка users с файлами names.txt и emails.txt');
  console.log('Количество пользователей:', users.length);
}

main();
