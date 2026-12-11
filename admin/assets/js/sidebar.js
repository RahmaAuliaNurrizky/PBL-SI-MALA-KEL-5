document.addEventListener('DOMContentLoaded', function () {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    const hamburger = document.getElementById('hamburger');
    const sidebar = document.querySelector('.sidebar');

    if (!hamburger || !sidebar) return;

    hamburger.addEventListener('click', function () {
        const terbuka = sidebar.classList.toggle('menu-terbuka');
        hamburger.classList.toggle('aktif', terbuka);
        hamburger.setAttribute('aria-expanded', terbuka);
        hamburger.setAttribute('aria-label', terbuka ? 'Tutup menu' : 'Buka menu');
    });

    sidebar.querySelectorAll('.sidebar-link').forEach(function (link) {
        link.addEventListener('click', function () {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('menu-terbuka');
                hamburger.classList.remove('aktif');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    });
});