function formatRupiah(angka) {
    return 'Rp' + angka.toLocaleString('id-ID');
}

function hitungSemua() {
    let totalSemua = 0;

    document.querySelectorAll('.edit-item-layanan').forEach(detail => {
        const inputBerat = detail.querySelector('.berat');
        const inputHarga = detail.querySelector('.harga');

        if (!inputBerat || !inputHarga) {
            return;
        }

        const berat = parseFloat(inputBerat.value) || 0;
        const harga = parseFloat(inputHarga.dataset.harga) || 0;
        const subtotal = berat * harga;

        inputHarga.value = formatRupiah(subtotal);
        totalSemua += subtotal;
    });

    document.getElementById('totalKeseluruhan').textContent =
        formatRupiah(totalSemua);
}

const tombolTambah = document.getElementById('tambahPesanan');
const containerPesananBaru = document.getElementById('containerPesananBaru');
const templateOpsiLayanan = document.getElementById('templateOpsiLayanan');

if (tombolTambah && containerPesananBaru && templateOpsiLayanan) {
    tombolTambah.addEventListener('click', function () {
        const jumlahPesanan = document.querySelectorAll('.edit-item-layanan').length;
        const nomorPesanan = jumlahPesanan + 1;

        const section = document.createElement('div');
        section.className = 'edit-item-layanan';

        section.innerHTML = `
            <h4>Pesanan ${nomorPesanan}</h4>

            <div class="edit-detail-grid">
                <div class="edit-group">
                    <label>Jenis Layanan</label>
                    <select name="id_layanan_baru[]" class="edit-input pilih-layanan" required></select>
                </div>

                <div class="edit-group">
                    <label>Berat/Jumlah</label>
                    <input
                        type="number"
                        name="jumlah_baru[]"
                        class="edit-input berat"
                        placeholder="Masukkan berat"
                        min="0.01"
                        step="0.01"
                        value="0.00"
                        required
                    >
                </div>

                <div class="edit-group">
                    <label>Satuan</label>
                    <input
                        type="text"
                        class="edit-input satuan-layanan"
                        placeholder="-"
                        readonly
                    >
                </div>

                <div class="edit-group">
                    <label>Harga per Layanan</label>
                    <input
                        type="text"
                        class="edit-input harga-layanan"
                        placeholder="-"
                        readonly
                    >
                </div>

                <div class="edit-group">
                    <label>Subtotal</label>
                    <input
                        type="text"
                        class="edit-input harga"
                        data-harga="0"
                        value="Rp0"
                        readonly
                    >
                </div>
            </div>
        `;

        const selectLayanan = section.querySelector('.pilih-layanan');

        selectLayanan.appendChild(templateOpsiLayanan.content.cloneNode(true));

        containerPesananBaru.appendChild(section);
    });
}

document.addEventListener('change', function (event) {
    if (!event.target.classList.contains('pilih-layanan')) {
        return;
    }

    const select = event.target;
    const section = select.closest('.edit-item-layanan');
    const option = select.selectedOptions[0];

    const harga = parseFloat(option.dataset.harga) || 0;
    const satuan = option.dataset.satuan || '';
    const inputJumlah = section.querySelector('[name="jumlah_baru[]"]');

    if (satuan.toLowerCase() === 'pcs') {
        inputJumlah.min = '1';
        inputJumlah.step = '1';
        inputJumlah.value = '0';
        inputJumlah.placeholder = 'Masukkan jumlah pcs';
    } else {
        inputJumlah.min = '0.01';
        inputJumlah.step = '0.01';
        inputJumlah.value = '0.00';
        inputJumlah.placeholder = 'Masukkan berat';
    }

    section.querySelector('.satuan-layanan').value = satuan;

    section.querySelector('.harga-layanan').value =
        formatRupiah(harga);

    section.querySelector('.harga').dataset.harga = harga;

    hitungSemua();
});

document.addEventListener('input', function (event) {
    if (event.target.classList.contains('berat')) {
        hitungSemua();
    }
});

const tombolTutupModal = document.getElementById('tutupModalWajibIsiBerat');

if (tombolTutupModal) {
    tombolTutupModal.addEventListener('click', function () {
        const modal = document.getElementById('modalWajibIsiBerat');

        if (modal) {
            modal.remove();
        }
    });
}

hitungSemua();