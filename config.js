// Application configuration
// All sensitive values are loaded from environment variables

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const config = {
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    username: process.env.DB_USERNAME || 'admin',
    password: requireEnv('DB_PASSWORD'),
    database: process.env.DB_NAME || 'myapp_production'
  },
  api: {
    apiKey: requireEnv('API_KEY'),
    baseUrl: process.env.API_BASE_URL || 'https://api.example.com'
  },
  jwt: {
    secret: requireEnv('JWT_SECRET'),
    expiresIn: process.env.JWT_EXPIRES_IN || '24h'
  }
};

module.exports = config;
