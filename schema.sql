CREATE DATABASE IF NOT EXISTS attraction_db;
USE attraction_db;

CREATE TABLE IF NOT EXISTS attractions (
  id          INT          NOT NULL AUTO_INCREMENT,
  name        VARCHAR(255) NOT NULL,
  detail      TEXT,
  coverimage  VARCHAR(500),
  latitude    DECIMAL(10, 7),
  longitude   DECIMAL(10, 7),
  likes       INT          NOT NULL DEFAULT 0,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
);