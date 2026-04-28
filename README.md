"# PWL12-RBAC" 
#  PPWL12-RBAC — Role-Based Access Control dengan Bun.js & TypeScript

## 📌 Tujuan Praktikum

Praktikum ini bertujuan untuk memahami dan mengimplementasikan sistem **Role-Based Access Control (RBAC)** menggunakan teknologi modern berbasis JavaScript runtime **Bun.js** dengan bahasa **TypeScript**.

Setelah menyelesaikan praktikum ini, mahasiswa diharapkan mampu:

- Memahami konsep RBAC (Role, Permission, User) dan hubungan antar entitasnya
- Merancang struktur database relasional untuk sistem RBAC
- Membangun REST API menggunakan **Express.js** di atas **Bun.js**
- Mengimplementasikan middleware untuk pengecekan hak akses berdasarkan role
- Membuat tampilan antarmuka menggunakan **EJS** dan **Tailwind CSS**
- Menghubungkan aplikasi dengan database **MySQL** menggunakan `mysql2`

---

## 🧱 Teknologi yang Digunakan

| Teknologi | Keterangan |
|-----------|------------|
| [Bun.js](https://bun.sh) | JavaScript runtime yang cepat sebagai pengganti Node.js |
| TypeScript | Superset JavaScript dengan static typing |
| Express.js | Framework web untuk routing dan middleware |
| EJS | Template engine untuk render halaman HTML |
| MySQL2 | Driver koneksi ke database MySQL |
| Tailwind CSS | Framework CSS utility-first untuk styling |
| dotenv | Manajemen environment variable |

---

## 📁 Struktur Folder

```
PPWL12-RBAC/
├── .env                          # Konfigurasi environment
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── src/
    ├── index.ts                  # Entry point aplikasi
    ├── config/
    │   └── database.ts           # Koneksi MySQL
    ├── controllers/
    │   ├── userController.ts
    │   ├── roleController.ts
    │   └── permissionController.ts
    ├── models/
    │   ├── userModel.ts
    │   ├── roleModel.ts
    │   └── permissionModel.ts
    ├── routers/
    │   ├── userRoutes.ts
    │   ├── roleRoutes.ts
    │   └── permissionRoutes.ts
    ├── middleware/
    │   └── rbacMiddleware.ts     # Pengecekan hak akses
    └── views/
        ├── layouts/
        │   ├── header.ejs
        │   ├── sidebar.ejs
        │   └── footer.ejs
        ├── users/
        ├── roles/
        └── permissions/
```

---

## 🗄️ Desain Database

```
roles              permissions          users
─────────          ────────────         ─────────
id (PK)            id (PK)              id (PK)
name               name                 username
created_at         resource             password
                   action               role_id (FK → roles.id)

role_permissions (pivot)
────────────────────────
role_id (FK → roles.id)
permission_id (FK → permissions.id)
```

### Data Role & Permission

| Role | Permission |
|------|------------|
| admin | user:view, user:create, user:edit, user:delete |
| editor | user:view, user:create |
| viewer | user:view |

---

## ⚙️ Cara Menjalankan Proyek

### 1. Prasyarat

Pastikan sudah terinstall:
- [Bun.js](https://bun.sh) versi terbaru
- MySQL Server (XAMPP / MySQL Workbench)

### 2. Clone / Buka Folder Proyek

```bash
cd PPWL12-RBAC
```

### 3. Install Dependencies

```bash
bun install
```

### 4. Konfigurasi Environment

Buat atau edit file `.env` di root proyek:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=rbac_db
PORT=3000
```

### 5. Buat Database MySQL

Buka **MySQL Workbench**, buat tab query baru, lalu jalankan:

```sql
CREATE DATABASE IF NOT EXISTS rbac_db;
USE rbac_db;

CREATE TABLE roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE permissions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) UNIQUE NOT NULL,
  resource VARCHAR(50),
  action VARCHAR(20)
);

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role_id INT,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE SET NULL
);

CREATE TABLE role_permissions (
  role_id INT,
  permission_id INT,
  PRIMARY KEY (role_id, permission_id),
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE,
  FOREIGN KEY (permission_id) REFERENCES permissions(id) ON DELETE CASCADE
);

-- Seed Data
INSERT INTO roles (name) VALUES ('admin'), ('editor'), ('viewer');

INSERT INTO permissions (name, resource, action) VALUES 
  ('user:view', 'users', 'view'),
  ('user:create', 'users', 'create'),
  ('user:edit', 'users', 'edit'),
  ('user:delete', 'users', 'delete');

INSERT INTO role_permissions VALUES 
  (1,1),(1,2),(1,3),(1,4),
  (2,1),(2,2),
  (3,1);

INSERT INTO users (username, password, role_id) VALUES
  ('admin_user', 'password123', 1),
  ('editor_user', 'password123', 2),
  ('viewer_user', 'password123', 3);
```

Jalankan dengan **Ctrl + Shift + Enter**.

### 6. Jalankan Server

```bash
bun run src/index.ts
```

Server akan berjalan di **http://localhost:3000**

---

## 🧪 Testing RBAC

Gunakan query parameter `user_id` untuk mensimulasikan login sebagai role berbeda:

| URL | Role | Hak Akses |
|-----|------|-----------|
| `http://localhost:3000?user_id=1` | Admin | ✅ View, Create, Edit, Delete |
| `http://localhost:3000?user_id=2` | Editor | ✅ View, Create |
| `http://localhost:3000?user_id=3` | Viewer | ✅ View saja |
| Coba Edit/Delete sebagai Viewer | Viewer | ❌ 403 Forbidden |

---

## 🔐 Cara Kerja RBAC Middleware

```
Request masuk
     │
     ▼
simulateAuth → ambil user_id dari query string
     │
     ▼
checkPermission → query permission user dari DB
     │
     ├── ✅ Permission ada → lanjut ke Controller
     └── ❌ Permission tidak ada → 403 Forbidden
```

---

## 👨‍💻 Informasi Praktikum

| | |
|---|---|
| **Mata Kuliah** | Pemrograman Web Lanjut (PWL) |
| **Praktikum** | PPWL12 — Role-Based Access Control |
| **Runtime** | Bun.js v1.3.11 |
| **Database** | MySQL |"# PWL12-RBAC" 
"# PWL12-RBAC" 
