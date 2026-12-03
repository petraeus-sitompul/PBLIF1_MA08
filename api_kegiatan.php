<?php
header('Content-Type: application/json');
include 'koneksi.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $query = "SELECT * FROM kegiatan ORDER BY tanggal ASC, jam ASC";
    $result = mysqli_query($conn, $query);
    $data = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }
    echo json_encode($data);
} elseif ($method === 'POST') {
    $nama      = mysqli_real_escape_string($conn, $_POST['nama_kegiatan'] ?? '');
    $tanggal   = mysqli_real_escape_string($conn, $_POST['tanggal'] ?? '');
    $jam       = mysqli_real_escape_string($conn, $_POST['jam'] ?? '');
    $kategori  = mysqli_real_escape_string($conn, $_POST['kategori'] ?? '');
    $pic       = mysqli_real_escape_string($conn, $_POST['pic'] ?? '');
    $lokasi    = mysqli_real_escape_string($conn, $_POST['lokasi'] ?? '');
    $status    = mysqli_real_escape_string($conn, $_POST['status'] ?? '');
    $deskripsi = mysqli_real_escape_string($conn, $_POST['deskripsi'] ?? '');

    if ($nama === '' || $tanggal === '') {
        echo json_encode(['status' => 'error', 'message' => 'Nama Kegiatan dan Tanggal wajib diisi!']);
        exit;
    }

    $query = "INSERT INTO kegiatan (nama_kegiatan, tanggal, jam, kategori, pic, lokasi, status, deskripsi)
              VALUES ('$nama', '$tanggal', '$jam', '$kategori', '$pic', '$lokasi', '$status', '$deskripsi')";

    if (mysqli_query($conn, $query)) {
        echo json_encode(['status' => 'success']);
    } else {
        echo json_encode(['status' => 'error', 'message' => mysqli_error($conn)]);
    }
}
?>