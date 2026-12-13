<?php

session_start();

if (!isset($_SESSION['id_user']) || ($_SESSION['role'] ?? '') !== 'Admin') {
    header('Location: ../login.php');
    exit;
}

require_once __DIR__ . '/../includes/koneksi.php';

$page_title = "Review Pelanggan";
$active_page = "lihat-review";

$jumlahPerHalaman = 10;
$halaman = max(1, (int) ($_GET['halaman'] ?? 1));
$cari = trim($_GET['cari'] ?? '');

$offset = ($halaman - 1) * $jumlahPerHalaman;

$totalReview = 0;
$totalHalaman = 1;
$daftarReview = [];
$pesanError = '';


$where = "
    (
        NULLIF(TRIM(COALESCE(p.review::text, '')), '') IS NOT NULL
        OR
        NULLIF(TRIM(COALESCE(p.catatan_review, '')), '') IS NOT NULL
    )
";

$params = [];

if ($cari !== '') {
    $where .= "
        AND (
            CAST(p.id_pesanan AS TEXT) ILIKE :cari_id
            OR ('LD-' || LPAD(CAST(p.id_pesanan AS TEXT), 3, '0')) ILIKE :cari_kode
            OR u.nama_user ILIKE :cari_nama
            OR COALESCE(p.review::text, '') ILIKE :cari_review
            OR COALESCE(p.catatan_review, '') ILIKE :cari_catatan
        )
    ";

    $kataCari = '%' . $cari . '%';

    $params = [
        ':cari_id'      => $kataCari,
        ':cari_kode'    => $kataCari,
        ':cari_nama'    => $kataCari,
        ':cari_review'  => $kataCari,
        ':cari_catatan' => $kataCari
    ];
}

try {
    $sqlTotal = "
        SELECT COUNT(*)
        FROM public.pesanan p
        JOIN public.users u ON p.id_user = u.id_user
        WHERE $where
    ";

    $stmtTotal = $pdo->prepare($sqlTotal);
    $stmtTotal->execute($params);

    $totalReview = (int) $stmtTotal->fetchColumn();

    $totalHalaman = max(1, (int) ceil($totalReview / $jumlahPerHalaman));

    if ($halaman > $totalHalaman) {
        $halaman = $totalHalaman;
        $offset = ($halaman - 1) * $jumlahPerHalaman;
    }

    $sqlReview = "
        SELECT
            p.id_pesanan,
            u.nama_user,
            p.review,
            p.catatan_review
        FROM public.pesanan p
        JOIN public.users u ON p.id_user = u.id_user
        WHERE $where
        ORDER BY p.id_pesanan DESC
        LIMIT :batas
        OFFSET :offset
    ";

    $stmtReview = $pdo->prepare($sqlReview);

    foreach ($params as $key => $value) {
        $stmtReview->bindValue($key, $value, PDO::PARAM_STR);
    }

    $stmtReview->bindValue(':batas', $jumlahPerHalaman, PDO::PARAM_INT);
    $stmtReview->bindValue(':offset', $offset, PDO::PARAM_INT);

    $stmtReview->execute();

    $daftarReview = $stmtReview->fetchAll(PDO::FETCH_ASSOC);

} catch (PDOException $e) {
    $pesanError = "Terjadi kesalahan saat mengambil data review.";
}

function aman($teks) {
    return htmlspecialchars((string) $teks, ENT_QUOTES, 'UTF-8');
}

include 'includes/header.php';
include 'includes/sidebar.php';

?>

<main class="main-content halaman-review">
    <div class="review-top">
        <a href="dashboard.php" class="review-back" aria-label="Kembali ke dashboard">
            <span>&lsaquo;</span>
        </a>
        <div>
            <h1>Review Pelanggan</h1>
            <p>Lihat penilaian dan komentar dari pelanggan SI-MALA</p>
        </div>
    </div>

    <div class="review-card">
        <div class="review-toolbar">
            <form method="GET" action="" class="review-search">
                <input type="text" name="cari" value="<?= aman($cari) ?>" placeholder="Cari review/pelanggan...">
                <button type="submit" class="btn-cari">Cari</button>

                <?php if ($cari !== ''): ?>
                    <a href="lihat-review.php" class="btn-reset">Reset</a>
                <?php endif; ?>
            </form>
        </div>

        <?php if ($pesanError !== ''): ?>
            <div class="review-alert"><?= aman($pesanError) ?></div>
        <?php else: ?>

            <div class="review-table-wrapper">
                <table class="review-table">
                    <thead>
                        <tr>
                            <th>Kode Pesanan</th>
                            <th>Nama Pelanggan</th>
                            <th>Review</th>
                            <th>Catatan Review</th>
                            <th>Detail Pesanan</th>
                        </tr>
                    </thead>

                    <tbody>
                        <?php if (count($daftarReview) > 0): ?>
                            <?php foreach ($daftarReview as $review): ?>
                                <tr>
                                    <td>
                                        <span class="kode-pesanan">
                                            #LD-<?= str_pad((int) $review['id_pesanan'], 3, '0', STR_PAD_LEFT) ?>
                                        </span>
                                    </td>

                                    <td><?= aman($review['nama_user']) ?></td>

                                    <td>
                                        <?php if (!empty($review['review'])): ?>
                                            <span class="review-badge"><?= aman($review['review']) ?></span>
                                        <?php else: ?>
                                            <span class="teks-kosong">-</span>
                                        <?php endif; ?>
                                    </td>

                                    <td>
                                        <?php if (trim((string) $review['catatan_review']) !== ''): ?>
                                            <?= aman($review['catatan_review']) ?>
                                        <?php else: ?>
                                            <span class="teks-kosong">Tidak ada catatan</span>
                                        <?php endif; ?>
                                    </td>

                                    <td class="kolom-detail-pesanan">
                                        <a href="detail-pesanan.php?id_pesanan=<?= urlencode((string) $review['id_pesanan']) ?>&from=lihat-review.php"
                                            class="btn-detail">Lihat Detail &gt;</a>
                                    </td>
                                </tr>
                            <?php endforeach; ?>

                        <?php else: ?>
                            <tr>
                                <td colspan="5" class="data-kosong">
                                    <?= $cari !== '' ? 'Tidak ada review yang cocok dengan pencarian.' : 'Belum ada review pelanggan.' ?>
                                </td>
                            </tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>

            <?php if ($totalReview > 0): ?>
                <div class="review-footer">
                    <p class="review-info">
                        Menampilkan <?= $offset + 1 ?>
                        sampai <?= min($offset + $jumlahPerHalaman, $totalReview) ?>
                        dari <?= $totalReview ?> review
                    </p>

                    <?php if ($totalHalaman > 1): ?>
                        <div class="review-pagination">
                            <?php if ($halaman > 1): ?>
                                <a href="?<?= http_build_query(['cari' => $cari, 'halaman' => $halaman - 1]) ?>">&lsaquo;</a>
                            <?php endif; ?>

                            <span class="pagination-current"><?= $halaman ?> / <?= $totalHalaman ?></span>

                            <?php if ($halaman < $totalHalaman): ?>
                                <a href="?<?= http_build_query(['cari' => $cari, 'halaman' => $halaman + 1]) ?>">&rsaquo;</a>
                            <?php endif; ?>
                        </div>
                    <?php endif; ?>
                </div>
            <?php endif; ?>
        <?php endif; ?>
    </div>
</main>

<script defer src="<?= simala_asset('js/dashboard.js') ?>"></script>

</body>
</html>