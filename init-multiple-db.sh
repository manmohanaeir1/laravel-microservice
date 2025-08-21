#!/bin/bash
set -e
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" <<-EOSQL
    CREATE USER "user" WITH PASSWORD 'secret';
    CREATE DATABASE user_db OWNER "user";
    CREATE USER profile WITH PASSWORD 'secret';
    CREATE DATABASE profile_db OWNER profile;
    CREATE USER notification WITH PASSWORD 'secret';
    CREATE DATABASE notification_db OWNER notification;
    CREATE USER chat WITH PASSWORD 'secret';
    CREATE DATABASE chat_db OWNER chat;
EOSQL