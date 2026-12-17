CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(100) NOT NULL,
  role ENUM('admin', 'customer') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  inv VARCHAR(50) NOT NULL UNIQUE,
  game VARCHAR(80) NOT NULL,
  uid VARCHAR(50) NOT NULL,
  pack VARCHAR(80) NOT NULL,
  pay VARCHAR(100) NOT NULL,
  total INT NOT NULL,
  status VARCHAR(100) NOT NULL DEFAULT 'Pesanan Selesai (Item Terkirim)',
  time_label VARCHAR(60) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS tickets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  ticket_code VARCHAR(30) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  inv VARCHAR(50) DEFAULT '',
  msg TEXT NOT NULL,
  time_label VARCHAR(60) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT IGNORE INTO users (username, email, password, name, role) VALUES
('admin', 'admin@toptap.id', '$2y$10$E/2pGY.jrJYM.A7F909Fdule1hZYWa4LZa3imR/huSv8y7ZxhwdL.', 'Admin TopTap', 'admin'),
('pelanggan', 'user@gmail.com', '$2y$10$ThW2WsYELL7JlR967jTuKusKRUoEYPLIvaXrm4wMOsXsMEx1MKbfW', 'Pelanggan TopTap', 'customer')
ON DUPLICATE KEY UPDATE password = VALUES(password);

INSERT IGNORE INTO transactions (inv, game, uid, pack, pay, total, status, time_label) VALUES
('TT-20261113-8821', 'Mobile Legends', '84920192', '172 Diamond', 'QRIS Instan', 45214, 'Pesanan Selesai (Item Terkirim)', '13 Nov 2026, 17:10 WIB'),
('TT-20261113-7410', 'Valorant', '88291044', '344 VP', 'BCA Virtual Account', 91000, 'Pesanan Selesai (Item Terkirim)', '13 Nov 2026, 16:42 WIB');

INSERT IGNORE INTO tickets (ticket_code, name, inv, msg, time_label) VALUES
('CS-49201', 'Ky***zaa', 'TT-20261113-8821', 'Halo min, konfirmasi diamond ML sudah masuk dengan cepat. Terima kasih!', '13 Nov 2026, 17:15 WIB');