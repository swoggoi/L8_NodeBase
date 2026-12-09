import bcrypt from 'bcrypt';

const passwords = [
  'password1',
  'password2',
  'password3',
  'password4',
  'password5',
  'password6',
  'password7',
  'password8',
  'password9',
  'password10',
  'password11',
  'password12',
  'password13'
];

async function hashPasswords(list) {
  const tasks = list.map((password, index) => {
    const label = `Пароль ${index + 1}`;
    console.time(label);
    return bcrypt.hash(password, 10).then((hash) => {
      console.timeEnd(label);
      return hash;
    });
  });

  await Promise.all(tasks);

  console.log('');
  console.log('Вывод:');
  console.log('Время разное, потому что bcrypt специально делает хеширование "тяжелым" (salt + rounds).');
  console.log('Все 13 запусков идут параллельно через Promise.all, поэтому они конкурируют за CPU.');
  console.log('Из-за этого одни пароли заканчиваются быстрее, другие медленнее.');
}

hashPasswords(passwords);
