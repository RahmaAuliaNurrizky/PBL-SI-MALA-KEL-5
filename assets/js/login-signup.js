lucide.createIcons();

// Menampilkan atau menyembunyikan password
const password = document.getElementById('password');
const togglePassword = document.getElementById('togglePassword');

if (password && togglePassword) {
    togglePassword.addEventListener('click', function () {
        const iconPassword = document.getElementById('iconPassword');

        if (password.type === 'password') {
            password.type = 'text';
            iconPassword.setAttribute('data-lucide', 'eye-off');
        } else {
            password.type = 'password';
            iconPassword.setAttribute('data-lucide', 'eye');
        }

        lucide.createIcons();
    });
}

// Menampilkan atau menyembunyikan konfirmasi password
const konfirmasiPassword = document.getElementById('konfirmasi_password');
const toggleKonfirmasiPassword = document.getElementById('toggleKonfirmasiPassword');

if (konfirmasiPassword && toggleKonfirmasiPassword) {
    toggleKonfirmasiPassword.addEventListener('click', function () {
        const iconKonfirmasiPassword = document.getElementById('iconKonfirmasiPassword');

        if (konfirmasiPassword.type === 'password') {
            konfirmasiPassword.type = 'text';
            iconKonfirmasiPassword.setAttribute('data-lucide', 'eye-off');
        } else {
            konfirmasiPassword.type = 'password';
            iconKonfirmasiPassword.setAttribute('data-lucide', 'eye');
        }

        lucide.createIcons();
    });
}