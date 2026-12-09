import dotenv from 'dotenv';

dotenv.config({ quiet: true });

console.log('Текущий режим работы приложения:', process.env.MODE);
