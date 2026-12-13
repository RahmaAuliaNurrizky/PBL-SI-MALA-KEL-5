function initAutocompleteAlamat() {
    const inputAlamat = document.getElementById("alamat");
    const hasilAlamat = document.getElementById("hasil_alamat");

    if (!inputAlamat || !hasilAlamat) {
        return;
    }

    let timeoutPencarian;
    let controllerPencarian;

    const lokasiMalang = {
        lat: -7.9666,
        lon: 112.6326
    };

    function tampilkanPesan(pesan) {
        hasilAlamat.innerHTML = ` <div class="pesan-alamat">${pesan}</div> `;
        hasilAlamat.style.display = "block";
    }

    function formatAlamat(properties) {
        const bagianAlamat = [
            properties.name,
            properties.street,
            properties.housenumber,
            properties.suburb,
            properties.district,
            properties.city,
            properties.county,
            properties.state
        ];

        const hasil = [];

        bagianAlamat.forEach(function (bagian) {
            if (bagian && !hasil.some(item => item.toLowerCase() === bagian.toLowerCase())) {
                hasil.push(bagian);
            }
        });

        return hasil.join(", ");
    }

    function ambilNama(properties) {
        return properties.name || properties.street || properties.suburb || properties.city || "Lokasi";
    }

    function tampilkanHasil(data) {
        hasilAlamat.innerHTML = "";
        
        if (!data.features || data.features.length === 0) {
            tampilkanPesan("Alamat tidak ditemukan.");
            return;
        }

        data.features.forEach(function (fitur) {
            const properties = fitur.properties;
            const alamatLengkap = formatAlamat(properties);
            
            if (!alamatLengkap) {
                return;
            }

            const item = document.createElement("div");
            item.className = "item-alamat";

            const ikon = document.createElement("span");
            ikon.className = "ikon-lokasi";
            ikon.textContent = "📍";

            const informasi = document.createElement("div");
            informasi.className = "info-alamat";

            const nama = document.createElement("span");
            nama.className = "nama-alamat";
            nama.textContent = ambilNama(properties);

            const detail = document.createElement("span");
            detail.className = "detail-alamat-saran";
            detail.textContent = alamatLengkap;

            informasi.appendChild(nama);
            informasi.appendChild(detail);

            item.appendChild(ikon);
            item.appendChild(informasi);

            item.addEventListener("click", function () {
                inputAlamat.value = alamatLengkap;
                hasilAlamat.innerHTML = "";
                hasilAlamat.style.display = "none";
            });

            hasilAlamat.appendChild(item);
        });

        if (hasilAlamat.children.length === 0) {
            tampilkanPesan("Alamat tidak ditemukan.");
            return;
        }
        
        hasilAlamat.style.display = "block";
    }

    async function cariAlamat(keyword) {
        if (controllerPencarian) {
            controllerPencarian.abort();
        }

        controllerPencarian = new AbortController();

        const parameter = new URLSearchParams({
            q: keyword,
            lat: lokasiMalang.lat,
            lon: lokasiMalang.lon,
            limit: 8,
            countrycode: "ID"
        });

        const url = `https://photon.komoot.io/api/?${parameter.toString()}`;

        try {
            tampilkanPesan("Mencari alamat...");
            
            const response = await fetch(url, {
                signal: controllerPencarian.signal,
                cache: "no-store",
                mode: "cors"
            });

            if (!response.ok) {
                throw new Error("Gagal mengambil data alamat.");
            }

            const data = await response.json();
            tampilkanHasil(data);

        } catch (error) {
            if (error.name === "AbortError") {
                return;
            }

            tampilkanPesan("Tidak dapat memuat saran alamat. Silakan masukkan alamat secara manual.");
            console.error("Autocomplete alamat:", error);
        }
    }

    inputAlamat.addEventListener("input", function () {
        const keyword = inputAlamat.value.trim();
        
        clearTimeout(timeoutPencarian);
        
        if (controllerPencarian) {
            controllerPencarian.abort();
        }

        if (keyword.length < 3) {
            hasilAlamat.innerHTML = "";
            hasilAlamat.style.display = "none";
            return;
        }

        timeoutPencarian = setTimeout(function () {
            cariAlamat(keyword);
        }, 450);
    });

    document.addEventListener("click", function (event) {
        if (!event.target.closest(".autocomplete-wrapper")) {
            hasilAlamat.style.display = "none";
        }
    });

    inputAlamat.addEventListener("focus", function () {
        if (hasilAlamat.children.length > 0) {
            hasilAlamat.style.display = "block";
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAutocompleteAlamat);
} else {
    initAutocompleteAlamat();
}