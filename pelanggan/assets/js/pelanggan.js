// === TAMBAH DAN HAPUS LAYANAN ===
document.addEventListener("DOMContentLoaded", function () {
    const addServiceButton = document.getElementById("addServiceButton");
    const servicePicker = document.getElementById("servicePicker");
    const serviceSelect = document.getElementById("serviceSelect");
    const confirmServiceButton = document.getElementById("confirmServiceButton");
    const selectedServices = document.getElementById("selectedServices");
    const pickupForm = document.getElementById("pickupForm");

    if (addServiceButton && servicePicker && serviceSelect && confirmServiceButton && selectedServices) {
        addServiceButton.addEventListener("click", function () {
            servicePicker.classList.toggle("hidden");
        });

        confirmServiceButton.addEventListener("click", function () {
            const selectedOption = serviceSelect.options[serviceSelect.selectedIndex];

            if (!serviceSelect.value) {
                alert("Silakan pilih layanan terlebih dahulu.");
                return;
            }

            const existingServices = selectedServices.querySelectorAll('input[name="layanan[]"]');

            for (const input of existingServices) {
                if (input.value === serviceSelect.value) {
                    alert("Layanan tersebut sudah dipilih.");
                    return;
                }
            }

            const emptyService = selectedServices.querySelector(".empty-service");

            if (emptyService) {
                emptyService.remove();
            }

            const serviceRow = document.createElement("div");
            serviceRow.className = "selected-service";

            const hiddenInput = document.createElement("input");
            hiddenInput.type = "hidden";
            hiddenInput.name = "layanan[]";
            hiddenInput.value = selectedOption.value;

            const number = selectedServices.querySelectorAll(".selected-service").length + 1;

            serviceRow.innerHTML = `
                <span class="service-number">
                    ${number}
                </span>

                <span class="selected-service-name">
                    ${selectedOption.dataset.name}
                </span>

                <span class="selected-service-price">
                    Rp${Number(selectedOption.dataset.price).toLocaleString("id-ID")}/${selectedOption.dataset.satuan}
                </span>

                <button type="button" class="remove-service-button" title="Hapus layanan">
                    <i data-lucide="trash-2"></i>
                </button>
            `;

            serviceRow.prepend(hiddenInput);

            selectedServices.appendChild(serviceRow);

            if (typeof lucide !== "undefined") {
                lucide.createIcons();
            }

            serviceSelect.value = "";

            servicePicker.classList.add("hidden");
        });
    }

    // === HAPUS LAYANAN ===
    document.addEventListener("click", function (event) {
        const removeButton = event.target.closest(".remove-service-button");

        if (!removeButton) {
            return;
        }

        const serviceRow = removeButton.closest(".selected-service");

        if (serviceRow) {
            serviceRow.remove();

            updateServiceNumbers();
        }
    });

    // === UPDATE NO LAYANAN ===
    function updateServiceNumbers() {
        if (!selectedServices) {
            return;
        }

        const serviceRows = selectedServices.querySelectorAll(".selected-service");

        serviceRows.forEach(function (row, index) {
            const number = row.querySelector(".service-number");

            if (number) {
                number.textContent = index + 1;
            }
        });

        if (serviceRows.length === 0) {
            const existingEmpty = selectedServices.querySelector(".empty-service");

            if (!existingEmpty) {
                const emptyService = document.createElement("p");
                emptyService.className = "empty-service";
                emptyService.textContent = "Silakan pilih layanan.";

                selectedServices.appendChild(emptyService);
            }
        }
    }

//    === VALIDASI FORM ===
    if (pickupForm) {
        pickupForm.addEventListener("submit", function (event) {
            const alamat = document.getElementById("alamat");
            const tanggal = document.getElementById("tanggal");

            if (!alamat || alamat.value.trim() === "") {
                event.preventDefault();
                alert("Alamat wajib diisi.");
                return;
            }

            if (!tanggal || tanggal.value === "") {
                event.preventDefault();
                alert("Tanggal penjemputan wajib dipilih.");
                return;
            }

            const layanan = selectedServices ? selectedServices.querySelectorAll('input[name="layanan[]"]') : [];

            if (layanan.length === 0) {
                event.preventDefault();
                alert("Silakan pilih minimal satu layanan.");
                return;
            }
        });
    }
});

// === HAMBURGER DAN SIDEBAR ===
document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.querySelector('.sidebar');

    if (hamburger && sidebar) {
        hamburger.addEventListener('click', function () {
            const terbuka = sidebar.classList.toggle('menu-terbuka');
            hamburger.classList.toggle('aktif', terbuka);
            hamburger.setAttribute('aria-expanded', terbuka ? 'true' : 'false');
            hamburger.setAttribute('aria-label', terbuka ? 'Tutup menu' : 'Buka menu');
        });

        sidebar.querySelectorAll('.sidebar-link').forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.innerWidth <= 700) {
                    sidebar.classList.remove('menu-terbuka');
                    hamburger.classList.remove('aktif');
                    hamburger.setAttribute('aria-expanded', 'false');
                }
            });
        });

    } else {
        console.error('Elemen hamburger atau sidebar tidak ditemukan!');
    }
});

// === TAMPILKAN DAN SEMBUNYIKAN PASSWORD ===
document.addEventListener('click', function (event) {
    const button = event.target.closest('.toggle-password');

    if (!button) return;

    const target = button.getAttribute('data-target');
    const input = document.getElementById(target);

    if (!input) return;

    if (input.type === 'password') {
        input.type = 'text';
        button.innerHTML = '<i data-lucide="eye-off"></i>';
        button.setAttribute('aria-label', 'Sembunyikan password');
    } else {
        input.type = 'password';
        button.innerHTML = '<i data-lucide="eye"></i>';
        button.setAttribute('aria-label', 'Tampilkan password');
    }

    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});

// === REVIEW PESANAN ===
document.addEventListener('DOMContentLoaded', function () {
    const modalReview = document.getElementById('modalReview');
    const btnReview = document.getElementById('btnReview');
    const tutupReview = document.getElementById('tutupReview');

    const modalLihatReview = document.getElementById('modalLihatReview');
    const btnLihatReview = document.getElementById('btnLihatReview');
    const tutupLihatReview = document.getElementById('tutupLihatReview');

    btnReview?.addEventListener('click', function () {
        if (modalReview) {
            modalReview.style.display = 'flex';
        }
    });

    tutupReview?.addEventListener('click', function () {
        if (modalReview) {
            modalReview.style.display = 'none';
        }
    });

    btnLihatReview?.addEventListener('click', function () {
        if (modalLihatReview) {
            modalLihatReview.style.display = 'flex';
        }
    });

    tutupLihatReview?.addEventListener('click', function () {
        if (modalLihatReview) {
            modalLihatReview.style.display = 'none';
        }
    });

    [modalReview, modalLihatReview].forEach(function (modal) {
        modal?.addEventListener('click', function (e) {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });
});

// === REVIEW PESANAN ===
document.addEventListener('DOMContentLoaded', function () {
    const btnReview = document.getElementById('btnReview');
    const modalReview = document.getElementById('modalReview');
    const tutupReview = document.getElementById('tutupReview');

    const btnLihatReview = document.getElementById('btnLihatReview');
    const modalLihatReview = document.getElementById('modalLihatReview');
    const tutupLihatReview = document.getElementById('tutupLihatReview');

    if (btnReview && modalReview) {
        btnReview.addEventListener('click', function () {
            modalReview.style.display = 'flex';
        });
    }

    if (tutupReview && modalReview) {
        tutupReview.addEventListener('click', function () {
            modalReview.style.display = 'none';
        });
    }

    if (btnLihatReview && modalLihatReview) {
        btnLihatReview.addEventListener('click', function () {
            modalLihatReview.style.display = 'flex';
        });
    }

    if (tutupLihatReview && modalLihatReview) {
        tutupLihatReview.addEventListener('click', function () {
            modalLihatReview.style.display = 'none';
        });
    }

    [modalReview, modalLihatReview].forEach(function (modal) {
        if (modal) {
            modal.addEventListener('click', function (e) {
                if (e.target === modal) {
                    modal.style.display = 'none';
                }
            });
        }
    });
});