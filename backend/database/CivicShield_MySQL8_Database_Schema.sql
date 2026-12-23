CREATE DATABASE IF NOT EXISTS civicshield_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE civicshield_db;
SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS roles (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(40) NOT NULL UNIQUE,
 description VARCHAR(255),
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS users (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 role_id BIGINT UNSIGNED NOT NULL,
 full_name VARCHAR(120) NOT NULL,
 email VARCHAR(190) NULL UNIQUE,
 mobile_number VARCHAR(20) NOT NULL UNIQUE,
 password_hash VARCHAR(255) NOT NULL,
 account_status ENUM('PENDING','ACTIVE','SUSPENDED','REJECTED','DEACTIVATED') NOT NULL DEFAULT 'PENDING',
 email_verified BOOLEAN NOT NULL DEFAULT FALSE,
 mobile_verified BOOLEAN NOT NULL DEFAULT FALSE,
 last_login_at DATETIME NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 KEY idx_users_role_status(role_id,account_status),
 CONSTRAINT fk_users_role FOREIGN KEY(role_id) REFERENCES roles(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS citizen_profiles (
 user_id BIGINT UNSIGNED PRIMARY KEY,
 date_of_birth DATE NULL,
 gender VARCHAR(30) NULL,
 address_line VARCHAR(255) NULL,
 city VARCHAR(100) NULL,
 state VARCHAR(100) NULL,
 postal_code VARCHAR(12) NULL,
 profile_image_url VARCHAR(500) NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_citizen_user FOREIGN KEY(user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS police_stations (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 station_name VARCHAR(160) NOT NULL,
 station_code VARCHAR(40) NOT NULL UNIQUE,
 address_line VARCHAR(255) NOT NULL,
 city VARCHAR(100) NOT NULL,
 state VARCHAR(100) NOT NULL,
 postal_code VARCHAR(12) NULL,
 latitude DECIMAL(10,7) NULL,
 longitude DECIMAL(10,7) NULL,
 contact_number VARCHAR(20) NULL,
 email VARCHAR(190) NULL,
 is_active BOOLEAN NOT NULL DEFAULT TRUE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 KEY idx_station_location(latitude,longitude)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS police_profiles (
 user_id BIGINT UNSIGNED PRIMARY KEY,
 station_id BIGINT UNSIGNED NOT NULL,
 badge_number VARCHAR(60) NOT NULL UNIQUE,
 designation VARCHAR(100) NOT NULL,
 verification_status ENUM('PENDING','VERIFIED','REJECTED') NOT NULL DEFAULT 'PENDING',
 verified_by BIGINT UNSIGNED NULL,
 verified_at DATETIME NULL,
 is_active BOOLEAN NOT NULL DEFAULT TRUE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 KEY idx_police_eligibility(verification_status,is_active,station_id),
 CONSTRAINT fk_police_user FOREIGN KEY(user_id) REFERENCES users(id),
 CONSTRAINT fk_police_station FOREIGN KEY(station_id) REFERENCES police_stations(id),
 CONSTRAINT fk_police_verifier FOREIGN KEY(verified_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS officer_availability (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 officer_user_id BIGINT UNSIGNED NOT NULL UNIQUE,
 availability_status ENUM('AVAILABLE','BUSY','OFF_DUTY','ON_LEAVE') NOT NULL DEFAULT 'OFF_DUTY',
 latitude DECIMAL(10,7) NULL,
 longitude DECIMAL(10,7) NULL,
 location_updated_at DATETIME NULL,
 location_sharing_enabled BOOLEAN NOT NULL DEFAULT FALSE,
 active_assignment_count INT UNSIGNED NOT NULL DEFAULT 0,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 KEY idx_officer_status(availability_status,location_updated_at),
 KEY idx_officer_geo(latitude,longitude),
 CONSTRAINT fk_availability_officer FOREIGN KEY(officer_user_id) REFERENCES police_profiles(user_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incident_categories (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 name VARCHAR(100) NOT NULL UNIQUE,
 description VARCHAR(500) NULL,
 default_priority ENUM('LOW','MEDIUM','HIGH','CRITICAL') NOT NULL DEFAULT 'MEDIUM',
 is_active BOOLEAN NOT NULL DEFAULT TRUE,
 created_by BIGINT UNSIGNED NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 CONSTRAINT fk_category_creator FOREIGN KEY(created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incidents (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_code VARCHAR(40) NOT NULL UNIQUE,
 reporter_user_id BIGINT UNSIGNED NULL,
 category_id BIGINT UNSIGNED NOT NULL,
 title VARCHAR(180) NOT NULL,
 description TEXT NOT NULL,
 priority ENUM('LOW','MEDIUM','HIGH','CRITICAL') NOT NULL DEFAULT 'MEDIUM',
 status ENUM('SUBMITTED','UNDER_REVIEW','ASSIGNED','IN_PROGRESS','RESOLVED','REJECTED','WITHDRAWN') NOT NULL DEFAULT 'SUBMITTED',
 incident_datetime DATETIME NOT NULL,
 latitude DECIMAL(10,7) NOT NULL,
 longitude DECIMAL(10,7) NOT NULL,
 address_text VARCHAR(500) NULL,
 is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
 dispatch_radius_km DECIMAL(5,2) NOT NULL DEFAULT 10.00,
 submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 KEY idx_incident_status(status,priority,submitted_at),
 KEY idx_incident_geo(latitude,longitude),
 CONSTRAINT fk_incident_reporter FOREIGN KEY(reporter_user_id) REFERENCES users(id),
 CONSTRAINT fk_incident_category FOREIGN KEY(category_id) REFERENCES incident_categories(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incident_media (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NOT NULL,
 uploaded_by BIGINT UNSIGNED NULL,
 media_type ENUM('IMAGE','VIDEO','AUDIO','DOCUMENT') NOT NULL,
 storage_url VARCHAR(1000) NOT NULL,
 original_file_name VARCHAR(255) NULL,
 mime_type VARCHAR(120) NULL,
 file_size_bytes BIGINT UNSIGNED NULL,
 uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_media_incident(incident_id),
 CONSTRAINT fk_media_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_media_user FOREIGN KEY(uploaded_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incident_assignments (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NOT NULL,
 officer_user_id BIGINT UNSIGNED NOT NULL,
 assigned_by_user_id BIGINT UNSIGNED NULL,
 assignment_source ENUM('AUTO_ACCEPT','ADMIN_MANUAL','SYSTEM') NOT NULL,
 assignment_status ENUM('PRIMARY','RELEASED','COMPLETED','CANCELLED') NOT NULL DEFAULT 'PRIMARY',
 accepted_at DATETIME NULL,
 assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 released_at DATETIME NULL,
 KEY idx_assignment_incident(incident_id,assignment_status),
 KEY idx_assignment_officer(officer_user_id,assignment_status),
 CONSTRAINT fk_assignment_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_assignment_officer FOREIGN KEY(officer_user_id) REFERENCES police_profiles(user_id),
 CONSTRAINT fk_assignment_admin FOREIGN KEY(assigned_by_user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incident_status_history (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NOT NULL,
 changed_by_user_id BIGINT UNSIGNED NULL,
 previous_status VARCHAR(40) NULL,
 new_status VARCHAR(40) NOT NULL,
 remarks VARCHAR(1000) NULL,
 changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_status_incident_time(incident_id,changed_at),
 CONSTRAINT fk_history_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_history_user FOREIGN KEY(changed_by_user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incident_notes (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NOT NULL,
 author_user_id BIGINT UNSIGNED NOT NULL,
 note_text TEXT NOT NULL,
 visibility ENUM('INTERNAL','CITIZEN_VISIBLE') NOT NULL DEFAULT 'INTERNAL',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_notes_incident(incident_id,created_at),
 CONSTRAINT fk_notes_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_notes_author FOREIGN KEY(author_user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incident_escalations (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NOT NULL,
 escalation_level ENUM('ADMIN','SUPERVISOR','WIDER_RADIUS') NOT NULL,
 reason VARCHAR(500) NOT NULL,
 previous_radius_km DECIMAL(5,2) NULL,
 new_radius_km DECIMAL(5,2) NULL,
 notified_at DATETIME NULL,
 resolved_at DATETIME NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_escalation_incident(incident_id,created_at),
 CONSTRAINT fk_escalation_incident FOREIGN KEY(incident_id) REFERENCES incidents(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS emergency_contacts (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 citizen_user_id BIGINT UNSIGNED NOT NULL,
 contact_name VARCHAR(120) NOT NULL,
 mobile_number VARCHAR(20) NOT NULL,
 relationship VARCHAR(60) NOT NULL,
 is_primary BOOLEAN NOT NULL DEFAULT FALSE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 KEY idx_contacts_citizen(citizen_user_id),
 CONSTRAINT fk_contact_citizen FOREIGN KEY(citizen_user_id) REFERENCES citizen_profiles(user_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS sos_alerts (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 alert_code VARCHAR(40) NOT NULL UNIQUE,
 citizen_user_id BIGINT UNSIGNED NOT NULL,
 incident_id BIGINT UNSIGNED NULL,
 latitude DECIMAL(10,7) NOT NULL,
 longitude DECIMAL(10,7) NOT NULL,
 address_text VARCHAR(500) NULL,
 status ENUM('TRIGGERED','DISPATCHING','ASSIGNED','CANCELLED','CLOSED') NOT NULL DEFAULT 'TRIGGERED',
 triggered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 closed_at DATETIME NULL,
 KEY idx_sos_status(status,triggered_at),
 CONSTRAINT fk_sos_citizen FOREIGN KEY(citizen_user_id) REFERENCES users(id),
 CONSTRAINT fk_sos_incident FOREIGN KEY(incident_id) REFERENCES incidents(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS safety_alerts (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 title VARCHAR(180) NOT NULL,
 message TEXT NOT NULL,
 severity ENUM('INFO','WARNING','URGENT','CRITICAL') NOT NULL DEFAULT 'INFO',
 area_name VARCHAR(180) NULL,
 latitude DECIMAL(10,7) NULL,
 longitude DECIMAL(10,7) NULL,
 radius_km DECIMAL(6,2) NULL,
 starts_at DATETIME NOT NULL,
 expires_at DATETIME NULL,
 is_active BOOLEAN NOT NULL DEFAULT TRUE,
 created_by BIGINT UNSIGNED NOT NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_safety_active(is_active,starts_at,expires_at),
 CONSTRAINT fk_safety_creator FOREIGN KEY(created_by) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS missing_persons (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NULL,
 reporter_user_id BIGINT UNSIGNED NOT NULL,
 person_name VARCHAR(160) NOT NULL,
 age_estimate SMALLINT UNSIGNED NULL,
 gender VARCHAR(30) NULL,
 last_seen_datetime DATETIME NOT NULL,
 last_seen_location VARCHAR(500) NOT NULL,
 description TEXT NULL,
 contact_number VARCHAR(20) NULL,
 status ENUM('REPORTED','SEARCHING','FOUND','CLOSED') NOT NULL DEFAULT 'REPORTED',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 KEY idx_missing_status(status,last_seen_datetime),
 CONSTRAINT fk_missing_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_missing_reporter FOREIGN KEY(reporter_user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS lost_found_items (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NULL,
 reporter_user_id BIGINT UNSIGNED NOT NULL,
 item_type ENUM('LOST','FOUND') NOT NULL,
 item_name VARCHAR(160) NOT NULL,
 description TEXT NULL,
 location_text VARCHAR(500) NOT NULL,
 incident_datetime DATETIME NOT NULL,
 contact_number VARCHAR(20) NULL,
 status ENUM('OPEN','MATCHED','RETURNED','CLOSED') NOT NULL DEFAULT 'OPEN',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 KEY idx_lost_found(item_type,status),
 CONSTRAINT fk_lost_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_lost_reporter FOREIGN KEY(reporter_user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incident_feedback (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NOT NULL,
 citizen_user_id BIGINT UNSIGNED NOT NULL,
 rating TINYINT UNSIGNED NOT NULL,
 comments VARCHAR(1500) NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 UNIQUE KEY uk_feedback_incident_citizen(incident_id,citizen_user_id),
 CONSTRAINT fk_feedback_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_feedback_citizen FOREIGN KEY(citizen_user_id) REFERENCES users(id),
 CONSTRAINT chk_feedback_rating CHECK(rating BETWEEN 1 AND 5)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS incident_withdrawals (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NOT NULL,
 requested_by_user_id BIGINT UNSIGNED NOT NULL,
 reason VARCHAR(1000) NOT NULL,
 decision ENUM('PENDING','APPROVED','REJECTED') NOT NULL DEFAULT 'PENDING',
 reviewed_by_user_id BIGINT UNSIGNED NULL,
 reviewed_at DATETIME NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_withdrawal_incident(incident_id,decision),
 CONSTRAINT fk_withdrawal_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_withdrawal_requester FOREIGN KEY(requested_by_user_id) REFERENCES users(id),
 CONSTRAINT fk_withdrawal_reviewer FOREIGN KEY(reviewed_by_user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS notifications (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 recipient_user_id BIGINT UNSIGNED NOT NULL,
 incident_id BIGINT UNSIGNED NULL,
 notification_type VARCHAR(60) NOT NULL,
 title VARCHAR(180) NOT NULL,
 message VARCHAR(1000) NOT NULL,
 is_read BOOLEAN NOT NULL DEFAULT FALSE,
 deduplication_key VARCHAR(190) NULL UNIQUE,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 read_at DATETIME NULL,
 KEY idx_notifications_recipient(recipient_user_id,is_read,created_at),
 CONSTRAINT fk_notification_recipient FOREIGN KEY(recipient_user_id) REFERENCES users(id),
 CONSTRAINT fk_notification_incident FOREIGN KEY(incident_id) REFERENCES incidents(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ai_analysis (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 incident_id BIGINT UNSIGNED NOT NULL,
 model_name VARCHAR(160) NOT NULL,
 model_version VARCHAR(80) NULL,
 risk_score DECIMAL(5,2) NULL,
 suggested_priority ENUM('LOW','MEDIUM','HIGH','CRITICAL') NULL,
 summary TEXT NULL,
 recommendations TEXT NULL,
 human_review_status ENUM('PENDING','ACCEPTED','OVERRIDDEN','REJECTED') NOT NULL DEFAULT 'PENDING',
 reviewed_by_user_id BIGINT UNSIGNED NULL,
 reviewed_at DATETIME NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_ai_incident(incident_id,created_at),
 CONSTRAINT fk_ai_incident FOREIGN KEY(incident_id) REFERENCES incidents(id),
 CONSTRAINT fk_ai_reviewer FOREIGN KEY(reviewed_by_user_id) REFERENCES users(id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS audit_logs (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 actor_user_id BIGINT UNSIGNED NULL,
 action VARCHAR(120) NOT NULL,
 entity_type VARCHAR(100) NOT NULL,
 entity_id VARCHAR(80) NULL,
 old_values JSON NULL,
 new_values JSON NULL,
 ip_address VARCHAR(45) NULL,
 user_agent VARCHAR(500) NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 KEY idx_audit_actor_time(actor_user_id,created_at),
 KEY idx_audit_entity(entity_type,entity_id),
 CONSTRAINT fk_audit_actor FOREIGN KEY(actor_user_id) REFERENCES users(id)
) ENGINE=InnoDB;

INSERT IGNORE INTO roles(name,description) VALUES
('CITIZEN','Citizen account'),('POLICE','Police officer account'),('ADMIN','Administrator account');

INSERT IGNORE INTO incident_categories(name,description,default_priority) VALUES
('Theft','Theft or robbery related incident','HIGH'),
('Harassment','Harassment or stalking related incident','HIGH'),
('Accident','Road or other accident','HIGH'),
('Missing Person','Missing person report','HIGH'),
('Lost & Found','Lost or found property','LOW'),
('Cyber Crime','Online fraud or cyber incident','HIGH'),
('Domestic Violence','Domestic violence or abuse','CRITICAL'),
('Public Disturbance','Public nuisance or disturbance','MEDIUM'),
('Other','Other reportable incident','MEDIUM');
