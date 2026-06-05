CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  wechat_openid VARCHAR(64) NOT NULL UNIQUE,
  wechat_unionid VARCHAR(64) NULL,
  nickname VARCHAR(80) NULL,
  avatar_url VARCHAR(512) NULL,
  phone VARCHAR(32) NULL,
  campus_email VARCHAR(160) NULL,
  campus_verified TINYINT(1) NOT NULL DEFAULT 0,
  role VARCHAR(32) NOT NULL DEFAULT 'USER',
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
);

CREATE TABLE admin_users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(80) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(32) NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'ACTIVE',
  last_login_at DATETIME NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
);

CREATE TABLE categories (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  parent_id BIGINT NULL,
  name VARCHAR(80) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  enabled TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL
);

CREATE TABLE items (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  seller_id BIGINT NOT NULL,
  category_id BIGINT NOT NULL,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NULL,
  currency CHAR(3) NOT NULL DEFAULT 'GBP',
  condition_level VARCHAR(32) NOT NULL,
  location_label VARCHAR(120) NULL,
  accepts_barter TINYINT(1) NOT NULL DEFAULT 0,
  barter_preference VARCHAR(255) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'PENDING_REVIEW',
  review_reason VARCHAR(255) NULL,
  view_count INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  INDEX idx_items_search (status, category_id, created_at),
  INDEX idx_items_seller (seller_id)
);

CREATE TABLE item_images (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  item_id BIGINT NOT NULL,
  object_key VARCHAR(255) NOT NULL,
  url VARCHAR(512) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  moderation_status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
  created_at DATETIME NOT NULL,
  INDEX idx_item_images_item (item_id, sort_order)
);

CREATE TABLE favorites (
  user_id BIGINT NOT NULL,
  item_id BIGINT NOT NULL,
  created_at DATETIME NOT NULL,
  PRIMARY KEY (user_id, item_id)
);

CREATE TABLE conversations (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  item_id BIGINT NOT NULL,
  buyer_id BIGINT NOT NULL,
  seller_id BIGINT NOT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'OPEN',
  last_message_at DATETIME NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  UNIQUE KEY uk_conversation_item_buyer (item_id, buyer_id),
  INDEX idx_conversations_buyer (buyer_id, last_message_at),
  INDEX idx_conversations_seller (seller_id, last_message_at)
);

CREATE TABLE messages (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  conversation_id BIGINT NOT NULL,
  sender_id BIGINT NOT NULL,
  content TEXT NOT NULL,
  message_type VARCHAR(32) NOT NULL DEFAULT 'TEXT',
  status VARCHAR(32) NOT NULL DEFAULT 'VISIBLE',
  created_at DATETIME NOT NULL,
  INDEX idx_messages_conversation (conversation_id, created_at)
);

CREATE TABLE offers (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  item_id BIGINT NOT NULL,
  buyer_id BIGINT NOT NULL,
  seller_id BIGINT NOT NULL,
  type VARCHAR(32) NOT NULL,
  offered_item_id BIGINT NULL,
  offered_price DECIMAL(10,2) NULL,
  message VARCHAR(500) NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'PENDING',
  expires_at DATETIME NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  INDEX idx_offers_item (item_id, status),
  INDEX idx_offers_buyer (buyer_id, created_at),
  INDEX idx_offers_seller (seller_id, created_at)
);

CREATE TABLE reports (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  reporter_id BIGINT NOT NULL,
  target_type VARCHAR(32) NOT NULL,
  target_id BIGINT NOT NULL,
  reason VARCHAR(80) NOT NULL,
  detail TEXT NULL,
  status VARCHAR(32) NOT NULL DEFAULT 'OPEN',
  handler_id BIGINT NULL,
  result VARCHAR(255) NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  INDEX idx_reports_status (status, created_at),
  INDEX idx_reports_target (target_type, target_id)
);

CREATE TABLE audit_logs (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  actor_id BIGINT NULL,
  actor_role VARCHAR(32) NOT NULL,
  action VARCHAR(80) NOT NULL,
  target_type VARCHAR(32) NULL,
  target_id BIGINT NULL,
  ip_address VARCHAR(64) NULL,
  detail_json JSON NULL,
  created_at DATETIME NOT NULL,
  INDEX idx_audit_target (target_type, target_id),
  INDEX idx_audit_created (created_at)
);
