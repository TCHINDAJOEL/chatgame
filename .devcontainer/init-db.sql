-- Initialize database for Events Management Application with Nuxt + Adonis + Capacitor

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Create initial schema
CREATE SCHEMA IF NOT EXISTS public;

-- Grant privileges
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;

-- Comment
COMMENT ON DATABASE chatgame IS 'Events Management Application - Nuxt + Adonis + Capacitor stack';
