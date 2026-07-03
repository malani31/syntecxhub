import dotenv from 'dotenv';

dotenv.config();

const config={
    mongo_url:process.env.MONGO_URL
}

export default config;