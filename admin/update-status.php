<?php

session_start();

if (!isset($_SESSION['id_user']) || ($_SESSION['role'] ?? '') !== 'Admin') {
    header('Location: ../login.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: dashboard.php');
    exit;
}

$fileStatus = __DIR__ . '/../includes/status_buka.json';
$status = ($_POST['status'] ?? '') === 'buka' ? 'buka' : 'tutup';
$dataStatus = ['status' => $status];
$jsonStatus = json_encode($dataStatus, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

if ($jsonStatus === false) {
    die('Gagal membuat data status laundry.');
}

$hasil = file_put_contents($fileStatus, $jsonStatus . PHP_EOL, LOCK_EX);

if ($hasil === false) {
    die('Gagal memperbarui status laundry.');
}

header('Location: dashboard.php');
exit;