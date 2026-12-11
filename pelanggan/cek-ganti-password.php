<?php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (($_SESSION['wajib_ganti_password'] ?? false) === true) {
    header('Location: ubah-password.php');
    exit;
}

?>