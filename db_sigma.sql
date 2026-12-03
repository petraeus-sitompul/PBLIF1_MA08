CREATE DATABASE IF NOT EXISTS db_sigma;
USE db_sigma;

CREATE TABLE users (
    id_user INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(100) NOT NULL,
    nama_lengkap VARCHAR(100) NOT NULL
);

INSERT INTO users (username, password, nama_lengkap) VALUES
('admin', 'admin123', 'Admin'),
('3312611105', '123456', 'Danishagam Cisco'),
('3312611106', '123456', 'Petraeus Sitompul');

CREATE TABLE anggota (
    id_anggota INT AUTO_INCREMENT PRIMARY KEY,
    nim VARCHAR(20) NOT NULL,
    nama_lengkap VARCHAR(100) NOT NULL,
    jabatan VARCHAR(50) NOT NULL
);

INSERT INTO anggota (nim, nama_lengkap, jabatan) VALUES
('3312611106', 'Petraeus Sitompul', 'Ketua'),
('3312611105', 'Danishagam Cisco', 'Wakil Ketua');

CREATE TABLE kegiatan (
    id_kegiatan INT AUTO_INCREMENT PRIMARY KEY,
    nama_kegiatan VARCHAR(150) NOT NULL,
    tanggal DATE NOT NULL,
    jam VARCHAR(10) NOT NULL,
    kategori VARCHAR(50) NOT NULL,
    pic VARCHAR(100) NOT NULL,
    lokasi VARCHAR(100) NOT NULL,
    status VARCHAR(30) NOT NULL,
    deskripsi TEXT
);

INSERT INTO kegiatan (nama_kegiatan, tanggal, jam, kategori, pic, lokasi, status, deskripsi) VALUES
('Rapat Organisasi', '2026-09-12', '09:00', 'Rapat', 'Petraeus Sitompul', 'Ruang GU 702', 'Direncanakan', 'Rapat rutin koordinasi pengurus.'),
('Workshop IT', '2026-09-15', '13:00', 'Pelatihan', 'Danishagam Cisco', 'Ruang GU 705', 'Berlangsung', 'Pelatihan dasar pengembangan web.');