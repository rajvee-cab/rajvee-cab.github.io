-- Rajvee Cab Hostinger MySQL Database Schema
-- Import this file into phpMyAdmin inside your selected Hostinger database (e.g. u000000000_rajvee)

CREATE TABLE IF NOT EXISTS site_settings (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  domain VARCHAR(150) NOT NULL DEFAULT 'https://rajveecab.in',
  call_phone VARCHAR(25) NOT NULL DEFAULT '+918238383222',
  whatsapp_number VARCHAR(20) NOT NULL DEFAULT '918238383222',
  email VARCHAR(120) NOT NULL DEFAULT 'rajveecab@gmail.com',
  dispatch_status VARCHAR(60) NOT NULL DEFAULT '24x7 Active',
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT IGNORE INTO site_settings (id, domain, call_phone, whatsapp_number, email, dispatch_status)
VALUES (1, 'https://rajveecab.in', '+918238383222', '918238383222', 'rajveecab@gmail.com', '24x7 Active');

CREATE TABLE IF NOT EXISTS drivers (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(25) NOT NULL,
  vehicle_type VARCHAR(80) NOT NULL DEFAULT 'Swift Dzire (Sedan)',
  vehicle_no VARCHAR(30) NOT NULL DEFAULT '',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leads (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  lead_source ENUM('Form', 'WhatsApp', 'Call', 'AI Chat') NOT NULL DEFAULT 'Form',
  trip_type VARCHAR(100) NOT NULL DEFAULT 'One Way',
  car_type VARCHAR(100) NOT NULL DEFAULT 'Swift Dzire (Sedan)',
  pickup VARCHAR(180) NOT NULL DEFAULT 'Rajkot',
  drop_location VARCHAR(180) NOT NULL DEFAULT 'Ahmedabad',
  travel_date VARCHAR(80) NOT NULL DEFAULT 'Immediate / Today',
  contact_no VARCHAR(60) NOT NULL DEFAULT '',
  quoted_fare VARCHAR(40) NOT NULL DEFAULT '',
  status ENUM('New', 'Contacted', 'Booked', 'Completed', 'No Message', 'Cancelled') NOT NULL DEFAULT 'New',
  driver_id INT UNSIGNED NULL,
  driver_name VARCHAR(100) NOT NULL DEFAULT '',
  driver_phone VARCHAR(25) NOT NULL DEFAULT '',
  notes TEXT NULL,
  page_url VARCHAR(400) NOT NULL DEFAULT '',
  utm_source VARCHAR(120) NOT NULL DEFAULT 'direct',
  client_timestamp VARCHAR(80) NOT NULL DEFAULT '',
  user_location VARCHAR(180) NOT NULL DEFAULT '',
  user_lat VARCHAR(30) NOT NULL DEFAULT '',
  user_lng VARCHAR(30) NOT NULL DEFAULT '',
  chat_session_id VARCHAR(64) NOT NULL DEFAULT '',
  ip_hash CHAR(64) NOT NULL DEFAULT '',
  deleted_at TIMESTAMP NULL DEFAULT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_leads_status (status),
  INDEX idx_leads_source (lead_source),
  INDEX idx_leads_deleted (deleted_at),
  INDEX idx_leads_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(100) NOT NULL DEFAULT 'Rajvee Cab Admin',
  role ENUM('admin', 'staff') NOT NULL DEFAULT 'admin',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_sessions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  admin_id INT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  user_agent VARCHAR(255) NOT NULL DEFAULT '',
  expires_at DATETIME NOT NULL,
  last_seen_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_admin_sessions_admin (admin_id),
  INDEX idx_admin_sessions_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_push_config (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  public_key VARCHAR(255) NOT NULL,
  public_pem TEXT NOT NULL,
  private_pem TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_push_subscriptions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  endpoint_hash CHAR(64) NOT NULL UNIQUE,
  endpoint TEXT NOT NULL,
  p256dh VARCHAR(255) NOT NULL,
  auth VARCHAR(255) NOT NULL,
  device_label VARCHAR(150) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS ai_chat_logs (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  session_id VARCHAR(64) NOT NULL,
  lang VARCHAR(10) NOT NULL DEFAULT '',
  user_message TEXT NOT NULL,
  reply_message TEXT NOT NULL,
  pickup VARCHAR(180) NOT NULL DEFAULT '',
  drop_location VARCHAR(180) NOT NULL DEFAULT '',
  car_type VARCHAR(100) NOT NULL DEFAULT '',
  estimated_fare VARCHAR(60) NOT NULL DEFAULT '',
  phone VARCHAR(30) NOT NULL DEFAULT '',
  user_location VARCHAR(180) NOT NULL DEFAULT '',
  page_url VARCHAR(400) NOT NULL DEFAULT '',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_chat_session (session_id),
  INDEX idx_chat_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
