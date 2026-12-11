document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('modalPembayaran');
    const tombolBuka = document.getElementById('bukaModalPembayaran');
    const tombolTutup = document.getElementById('tutupModalPembayaran');
    const form = document.getElementById('formPembayaran');
    const jumlahDibayar = document.getElementById('jumlahDibayar');
    const pesan = document.getElementById('pesanPembayaran');

    if (!modal || !tombolBuka || !tombolTutup || !form) {
        return;
    }

    const totalTagihan = Number(modal.dataset.total);

    tombolBuka.addEventListener('click', function () {
        modal.classList.add('aktif');
    });

    tombolTutup.addEventListener('click', function () {
        modal.classList.remove('aktif');
        pesan.textContent = '';
    });

    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            modal.classList.remove('aktif');
            pesan.textContent = '';
        }
    });

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const jumlah = Number(jumlahDibayar.value);

        if (jumlah <= 0 || !Number.isFinite(jumlah)) {
            pesan.textContent = 'Jumlah pembayaran harus lebih dari 0.';
            return;
        }

        if (jumlah > totalTagihan) {
            pesan.textContent = 'Jumlah pembayaran tidak boleh melebihi total tagihan.';
            return;
        }

        const pilihanMetode = document.querySelector('input[name="metode_pembayaran"]:checked');

        if (!pilihanMetode) {
            pesan.textContent = 'Pilih metode pembayaran terlebih dahulu.';
            return;
        }

        const metode = pilihanMetode.value;

        const konfirmasi = confirm('Apakah data pembayaran sudah benar?\n\n' + 'Metode: ' + metode + '\n' + 'Jumlah: Rp' + jumlah.toLocaleString('id-ID'));

        if (konfirmasi) {
            HTMLFormElement.prototype.submit.call(form);
        }
    });
});

// === modal pesanan sudah lunas ===
const btnKelolaPesanan = document.getElementById('btnKelolaPesanan');
const modalPembayaranLunas = document.getElementById('modalPembayaranLunas');
const btnMengertiLunas = document.getElementById('btnMengertiLunas');

if (btnKelolaPesanan && modalPembayaranLunas) {
    btnKelolaPesanan.addEventListener('click', function () {
        modalPembayaranLunas.classList.add('aktif');
    });
}

if (btnMengertiLunas && modalPembayaranLunas) {
    btnMengertiLunas.addEventListener('click', function () {
        modalPembayaranLunas.classList.remove('aktif');
    });
}