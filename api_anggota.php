<?php
header('Content-Type: application/json');
include 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $query = "SELECT * FROM anggota ORDER BY id_anggota ASC";
    $result = mysqli_query($conn, $query);
    $data = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }
    echo json_encode($data);
} elseif ($method === 'POST') {
    $nim     = mysqli_real_escape_string($conn, $_POST['nim'] ?? '');
    $nama    = mysqli_real_escape_string($conn, $_POST['nama_lengkap'] ?? '');
    $jabatan = mysqli_real_escape_string($conn, $_POST['jabatan'] ?? '');

    if ($nim === '' || $nama === '') {
        echo json_encode(['status' => 'error', 'message' => 'NIM dan Nama Lengkap wajib diisi!']);
        exit;
    }

    $query = "INSERT INTO anggota (nim, nama_lengkap, jabatan) VALUES ('$nim', '$nama', '$jabatan')";
    if (mysqli_query($conn, $query)) {
        echo json_encode(['status' => 'success']);
    } else {
        echo json_encode(['status' => 'error', 'message' => mysqli_error($conn)]);
    }
}
?>