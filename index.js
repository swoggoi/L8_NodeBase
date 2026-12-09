import dotenv from 'dotenv';

dotenv.config({ quiet: true });

console.log('Имя:', process.env.NAME);
console.log('Фамилия:', process.env.SURNAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.LISTNUM);
console.log('Режим работы:', process.env.MODE);
