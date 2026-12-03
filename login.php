<?php
session_start();
header('Content-Type: application/json');
include 'koneksi.php';

$username = mysqli_real_escape_string($conn, $_POST['username'] ?? '');
$password = mysqli_real_escape_string($conn, $_POST['password'] ?? '');

$query = "SELECT * FROM users WHERE username = '$username' AND password = '$password'";
$result = mysqli_query($conn, $query);

if (mysqli_num_rows($result) > 0) {
    $user = mysqli_fetch_assoc($result);
    $_SESSION['user'] = $user['nama_lengkap'];
    echo json_encode([
        'status' => 'success',
        'nama' => $user['nama_lengkap']
    ]);
} else {
    echo json_encode([
        'status' => 'error',
        'message' => 'Username/NIM atau kata sandi salah!'
    ]);
}
?>