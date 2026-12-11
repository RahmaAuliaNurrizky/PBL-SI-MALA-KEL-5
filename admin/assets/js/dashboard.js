document.addEventListener('DOMContentLoaded', function () {
    function buatIkon() {
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    buatIkon();

    function updateJam() {
        const elemenJam = document.getElementById('jam-dashboard');

        if (!elemenJam) {
            return;
        }

        const jam = new Date().toLocaleTimeString('id-ID', {
            timeZone: 'Asia/Jakarta',
            hour: '2-digit',
            minute: '2-digit',
            hour12: false
        });

        elemenJam.textContent = jam + ' WIB';
    }

    if (document.getElementById('jam-dashboard')) {
        updateJam();
        setInterval(updateJam, 1000);
    }

    const inputStatus = document.querySelector('.switch input[name="status"]');

    if (inputStatus) {
        inputStatus.addEventListener('change', function () {
            this.form.submit();
        });
    }

    const modal = document.getElementById('modalReview');

    if (!modal) {
        return;
    }

    const elKode = document.getElementById('modalKode');
    const elNama = document.getElementById('modalNama');
    const elReview = document.getElementById('modalReviewIsi');
    const elCatatan = document.getElementById('modalCatatan');

    function isiReview(nilai) {
        elReview.innerHTML = '';
        const teks = (nilai || '').trim();
        const span = document.createElement('span');

        if (/^[1-5]$/.test(teks)) {
            const n = parseInt(teks, 10);
            span.className = 'review-bintang besar';
            span.textContent = '★'.repeat(n) + '☆'.repeat(5 - n);

            const angka = document.createElement('small');
            angka.className = 'review-angka';
            angka.textContent = n + ' dari 5';

            elReview.append(span, angka);
        } else if (teks !== '') {
            span.className = 'review-label';
            span.textContent = teks;
            elReview.append(span);
        } else {
            span.className = 'review-kosong';
            span.textContent = '-';
            elReview.append(span);
        }
    }

    function bukaModal(tombol) {
        const d = tombol.dataset;
        const catatan = (d.catatan || '').trim();

        elKode.textContent = d.kode || '-';
        elNama.textContent = d.nama || '-';
        isiReview(d.review);

        elCatatan.textContent = catatan !== '' ? catatan : 'Tidak ada catatan';
        elCatatan.classList.toggle('review-kosong', catatan === '');

        modal.classList.add('tampil');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function tutupModal() {
        modal.classList.remove('tampil');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.review-btn-lihat').forEach(function (tombol) {
        tombol.addEventListener('click', function () {
            bukaModal(tombol);
        });
    });

    modal.querySelectorAll('[data-tutup-modal]').forEach(function (tombol) {
        tombol.addEventListener('click', tutupModal);
    });

    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            tutupModal();
        }
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && modal.classList.contains('tampil')) {
            tutupModal();
        }
    });
});