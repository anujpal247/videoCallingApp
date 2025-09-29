import dotenv from 'dotenv';

function loadEnv() {
  dotenv.config();
}

loadEnv();

export const PORT = process.env.PORT || 4001;
