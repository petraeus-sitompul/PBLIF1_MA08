document.addEventListener("DOMContentLoaded", function () {
    const cardValues = document.querySelectorAll("#page-dashboard .card-value");

    function formatTanggal(tgl) {
        const bulan = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
        const bagian = tgl.split("-");
        if (bagian.length !== 3) return tgl;
        return `${parseInt(bagian[2])} ${bulan[parseInt(bagian[1]) - 1]} ${bagian[0]}`;
    }

    function getStatusStyle(status) {
        if (status === "Direncanakan") return "background:#e0f2fe; color:#075985;";
        if (status === "Berlangsung") return "background:#fef9c3; color:#854d0e;";
        return "background:#dcfce7; color:#166534;";
    }

    // 1. PROSES LOGIN
    const loginBtn = document.querySelector('#page-login label[for="nav-dash"]');
    if (loginBtn) {
        loginBtn.addEventListener("click", function (e) {
            e.preventDefault();
            const username = document.querySelector('#page-login input[type="text"]').value.trim();
            const password = document.querySelector('#page-login input[type="password"]').value.trim();

            if (!username || !password) {
                alert("Silakan isi Username/NIM dan Kata Sandi terlebih dahulu.");
                return;
            }

            const formData = new FormData();
            formData.append("username", username);
            formData.append("password", password);

            fetch("login.php", {
                method: "POST",
                body: formData
            })
                .then(res => res.json())
                .then(data => {
                    if (data.status === "success") {
                        document.getElementById("nav-dash").checked = true;
                        const topbarUser = document.querySelector(".topbar span");
                        if (topbarUser) topbarUser.textContent = data.nama;
                    } else {
                        alert(data.message);
                    }
                })
                .catch(() => alert("Gagal terhubung ke server PHP."));
        });
    }

    // 2. LOAD DATA ANGGOTA (READ)
    function loadAnggota() {
        fetch("api_anggota.php")
            .then(res => res.json())
            .then(data => {
                const tbody = document.querySelector("#page-anggota tbody");
                const picSelect = document.querySelectorAll(".modal-kegiatan select")[1];

                if (tbody) {
                    tbody.innerHTML = "";
                    data.forEach(item => {
                        tbody.innerHTML += `
                            <tr>
                                <td>${item.nim}</td>
                                <td><b>${item.nama_lengkap}</b></td>
                                <td><span class="badge">${item.jabatan}</span></td>
                                <td>
                                    <label for="toggle-modal-edit-anggota" class="btn btn-warning">Edit</label>
                                    <button class="btn btn-danger">Hapus</button>
                                </td>
                            </tr>
                        `;
                    });
                }

                if (picSelect && data.length > 0) {
                    picSelect.innerHTML = "";
                    data.forEach(item => {
                        picSelect.innerHTML += `<option>${item.nama_lengkap}</option>`;
                    });
                }

                if (cardValues[1]) {
                    cardValues[1].textContent = data.length;
                }
            });
    }

    // 3. TAMBAH DATA ANGGOTA (CREATE)
    const simpanAnggotaBtn = document.querySelector(".modal-anggota .modal-footer label.btn-primary");
    if (simpanAnggotaBtn) {
        simpanAnggotaBtn.addEventListener("click", function (e) {
            e.preventDefault();
            const form = document.querySelector(".modal-anggota form");
            const nim = form.querySelector('input[type="number"]').value.trim();
            const nama = form.querySelector('input[type="text"]').value.trim();
            const jabatan = form.querySelector("select").value;

            const formData = new FormData();
            formData.append("nim", nim);
            formData.append("nama_lengkap", nama);
            formData.append("jabatan", jabatan);

            fetch("api_anggota.php", {
                method: "POST",
                body: formData
            })
                .then(res => res.json())
                .then(data => {
                    if (data.status === "success") {
                        form.reset();
                        document.getElementById("toggle-modal-anggota").checked = false;
                        loadAnggota();
                        alert("Anggota berhasil ditambahkan!");
                    } else {
                        alert(data.message);
                    }
                });
        });
    }

    // 4. LOAD DATA KEGIATAN (READ)
    function loadKegiatan() {
        fetch("api_kegiatan.php")
            .then(res => res.json())
            .then(data => {
                const tbody = document.querySelector("#page-kegiatan tbody");
                if (tbody) {
                    tbody.innerHTML = "";
                    data.forEach(item => {
                        tbody.innerHTML += `
                            <tr>
                                <td><b>${item.nama_kegiatan}</b><br><small style="color:#64748b;">Kategori: ${item.kategori}</small></td>
                                <td>${formatTanggal(item.tanggal)}<br><small style="color:#64748b;">Pukul ${item.jam}</small></td>
                                <td>${item.lokasi}<br><small style="color:#64748b;">PIC: ${item.pic}</small></td>
                                <td><span class="badge" style="${getStatusStyle(item.status)}">${item.status}</span></td>
                                <td>
                                    <label for="toggle-modal-edit-kegiatan" class="btn btn-warning">Edit</label>
                                    <button class="btn btn-danger">Hapus</button>
                                </td>
                            </tr>
                        `;
                    });
                }

                if (cardValues[0]) {
                    cardValues[0].textContent = data.length;
                }
            });
    }

    // 5. TAMBAH DATA KEGIATAN (CREATE)
    const simpanKegiatanBtn = document.querySelector(".modal-kegiatan .modal-footer label.btn-primary");
    if (simpanKegiatanBtn) {
        simpanKegiatanBtn.addEventListener("click", function (e) {
            e.preventDefault();
            const form = document.querySelector(".modal-kegiatan form");
            const textInputs = form.querySelectorAll('input[type="text"]');
            const selects = form.querySelectorAll("select");

            const formData = new FormData();
            formData.append("nama_kegiatan", textInputs[0].value.trim());
            formData.append("tanggal", form.querySelector('input[type="date"]').value);
            formData.append("jam", form.querySelector('input[type="time"]').value);
            formData.append("kategori", selects[0].value);
            formData.append("pic", selects[1].value);
            formData.append("lokasi", textInputs[1].value.trim());
            formData.append("status", selects[2].value);
            formData.append("deskripsi", form.querySelector("textarea").value.trim());

            fetch("api_kegiatan.php", {
                method: "POST",
                body: formData
            })
                .then(res => res.json())
                .then(data => {
                    if (data.status === "success") {
                        form.reset();
                        document.getElementById("toggle-modal-kegiatan").checked = false;
                        loadKegiatan();
                        alert("Agenda kegiatan berhasil disimpan!");
                    } else {
                        alert(data.message);
                    }
                });
        });
    }

    // 6. NOTIFIKASI FITUR MINGGU KE-2 (EDIT, HAPUS, KATEGORI, PESERTA)
    document.addEventListener("click", function (e) {
        if (e.target.classList.contains("btn-danger")) {
            alert("Fitur Hapus belum aktif (masuk target progres Minggu 2).");
        }
        if (
            e.target.closest(".modal-edit-anggota .btn-primary") ||
            e.target.closest(".modal-edit-kegiatan .btn-primary") ||
            e.target.closest(".modal-edit-kategori .btn-primary") ||
            e.target.closest(".modal-edit-peserta .btn-primary")
        ) {
            e.preventDefault();
            alert("Fitur Edit belum aktif (masuk target progres Minggu 2).");
        }
        if (
            e.target.closest(".modal-kategori button.btn-primary") ||
            e.target.closest(".modal-peserta .btn-primary")
        ) {
            e.preventDefault();
            alert("Modul Kategori & Peserta masuk target progres Minggu 2.");
        }
    });

    // JALANKAN SAAT HALAMAN DIBUKA
    loadAnggota();
    loadKegiatan();
});