const dotenv = require('dotenv');
dotenv.config();

const requiredEnvVars = [
    'MONGODB_URI',
    'JWT_SECRET_KEY',
    'IMAGEKIT_PRIVATE_KEY'
];

const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar]);

if (missingEnvVars.length > 0) {
    console.error(' Missing required environment variables:');
    missingEnvVars.forEach(envVar => console.error(`   - ${envVar}`));
    console.error('\n📝 Please create a .env file with all required variables.');
    console.error('   See .env.example for reference.\n');
    process.exit(1);
}

if (process.env.JWT_SECRET_KEY === 'your-super-secret-jwt-key-change-in-production') {
    console.warn('️  WARNING: Using default JWT_SECRET_KEY. Change this in production!');
}

console.log('✅ Environment variables validated successfully');

module.exports = {
    NODE_ENV: process.env.NODE_ENV || 'development',
    PORT: process.env.PORT || 3000,
    MONGODB_URI: process.env.MONGODB_URI,
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    IMAGEKIT_PRIVATE_KEY: process.env.IMAGEKIT_PRIVATE_KEY
};
