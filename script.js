
// Mengambil elemen tombol menu
const menuToggle = document.getElementById("menu-toggle");

// Mengambil daftar navigasi
const navMenu = document.getElementById("nav-menu");

// Ketika tombol menu diklik
menuToggle.addEventListener("click", function () {

    // Menampilkan atau menyembunyikan menu
    navMenu.classList.toggle("active");

    // Memperbarui status tombol
    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // Mengubah ikon tombol
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

// Menutup menu setelah salah satu navigasi diklik
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// DATA STRUKTUR ORGANISASI PCC
const organizationData = [
    {
        group: "Administrator",
        members: [
            ["Alfin Rozzaq Nirwana", "Administrator"]
        ]
    },
    {
        group: "Sekretaris Umum",
        members: [
            ["Aisy Tsabita Amru", "Sekretaris Umum"]
        ]
    },
    {
        group: "Sekretaris",
        members: [
            ["Riztika", "Sekretaris 1"],
            ["Fanisa", "Sekretaris 2"],
            ["Xeny", "Sekretaris 3"]
        ]
    },
    {
        group: "Bendahara",
        members: [
            ["Ben", "Bendahara 1"],
            ["Amel", "Bendahara 2"],
            ["Ajrin", "Bendahara 3"]
        ]
    },
    {
        group: "Litbang",
        members: [
            ["Akbar", "Staff Litbang"],
            ["Dwy", "Staff Litbang"],
            ["Feby", "Staff Litbang"],
            ["Hafidz", "Staff Litbang"],
            ["Ika", "Staff Litbang"],
            ["Ihsan", "Staff Litbang"],
            ["Ilham", "Staff Litbang"],
            ["Bowo", "Staff Litbang"]
        ]
    },
    {
        group: "Divisi HRD",
        members: [
            ["Vanesa", "Ketua Divisi HRD"],
            ["Chelsa", "Staff HRD"],
            ["Rico", "Staff HRD"],
            ["Sevia", "Staff HRD"],
            ["Mikhael", "Staff HRD"]
        ]
    },
    {
        group: "Divisi Humas",
        members: [
            ["Gianita", "Ketua Divisi Humas"],
            ["Ivan", "Staff Humas"],
            ["Najwa", "Staff Humas"]
        ]
    },
    {
        group: "Divisi KRT",
        members: [
            ["Lian", "Ketua Divisi KRT"],
            ["Mita", "Staff KRT"],
            ["Dzaky", "Staff KRT"],
            ["Faiq", "Staff KRT"],
            ["Imma", "Staff KRT"],
            ["Satrio", "Staff KRT"],
            ["Suci", "Staff KRT"],
            ["Ulfan", "Staff KRT"]
        ]
    },
    {
        group: "Departemen Multimedia",
        members: [
            ["Rhafi", "Ketua Departemen Multimedia"],
            ["Adi", "Staff Multimedia"],
            ["Fajril", "Staff Multimedia"],
            ["Radhit", "Staff Multimedia"]
        ]
    },
    {
        group: "Departemen Network",
        members: [
            ["Dyo", "Ketua Departemen Network"],
            ["Aidan", "Staff Network"],
            ["Ramzi", "Staff Network"],
            ["Mukhlish", "Staff Network"]
        ]
    },
    {
        group: "Divisi Redaksi",
        members: [
            ["Audy", "Ketua Divisi Redaksi"],
            ["Sarah", "Staff Redaksi"],
            ["Kai", "Staff Redaksi"],
            ["Tyas", "Staff Redaksi"]
        ]
    },
    {
        group: "Departemen Software",
        members: [
            ["Riki", "Ketua Departemen Software"],
            ["Labib", "Staff Software"],
            ["Albi", "Staff Software"],
            ["Fira", "Staff Software"]
        ]
    },
    {
        group: "Divisi Workshop",
        members: [
            ["Abi", "Ketua Divisi Workshop"],
            ["Mirza", "Staff Workshop"],
            ["Angga", "Staff Workshop"],
            ["Ziddan", "Staff Workshop"],
            ["Rafif", "Staff Workshop"],
            ["Rahma", "Staff Workshop"]
        ]
    }
];

// NAMA FILE FOTO (tanpa .webp)
const memberPhotos = {
    "Alfin Rozzaq Nirwana": "Alfin Rozzaq Nirwana",
    "Aisy Tsabita Amru": "Aisy Tsabita Amru",
    "Riztika": "Riztika Merista Indriani",
    "Fanisa": "Fanisa Rahmania Hardiani",
    "Xeny": "Xeny Octavia Anggrainy",
    "Ben": "Benayya Nohan Admiraldo",
    "Amel": "Hilwa Azka Amalia Kukuh",
    "Ajrin": "Ajrina Eka Putri",
    "Akbar": "Akbar Hakim Muzaky",
    "Dwy": "Dwy Noor Fatimah",
    "Feby": "Feby Yuanggi Putri",
    "Hafidz": "Hafizh Iman Wicaksono",
    "Ika": "Ika Fuji Astuti",
    "Ihsan": "Muhammad Ihsan Naufal",
    "Ilham": "Muhammad Ilham Rijal Thaariq",
    "Bowo": "Wahyu Prasetyo Wibowo",
    "Vanesa": "Vanesa Mutiara A.N",
    "Chelsa": "Chelsa Bunga M",
    "Rico": "Noverico Dafa Putra Setiawan",
    "Sevia": "Sevia Sentra Hati",
    "Mikhael": "Mikhael Surya Adeputra",
    "Gianita": "Gianita Anargya Putri",
    "Ivan": "Ivan Priya Janitra",
    "Najwa": "Najwa Frizky Aulia",
    "Lian": "Pranaja Luthfi Belian",
    "Mita": "Mita Aulya Mustafa",
    "Dzaky": "Muhammad Dzaky Afani",
    "Faiq": "Muhammad Faiq Audah",
    "Imma": "Nur Aini Immawati",
    "Satrio": "Satrio Adzi Priambodo",
    "Suci": "Suci Aulia Putri",
    "Ulfan": "Ulfan Nayaka Dipta",
    "Rhafi": "Muhammad Rhafi Hairy Muslim",
    "Adi": "Ahmad Adi Nugroho",
    "Fajril": "Ahmad Fajril Falah",
    "Radhit": "M. Radhit Ulumudin",
    "Dyo": "Dyo Langgeng Saputra",
    "Aidan": "Ahmad Aidan Novetra",
    "Ramzi": "Muhammad Ramzi Ro_if",
    "Mukhlish": "Mukhlish Pratama Mulya",
    "Audy": "Audy Rahmania Wahyu Aji",
    "Sarah":"Maisarrah Khairunnisa Az-Zahra",
    "Kai": "Nazriel Farras Khairiya Putra Sisworo",
    "Tyas": "Salma Cahyaningtyas",
    "Riki": "Riki Ulir Niam",
    "Labib": "Labib Fauzi Khoirul Anam",
    "Fira": "Shafira Hasna Fauzi",
    "Albi": "Muhammad Bahrul Qolbi Shufi",
    "Abi": "Abimanyu Gilar Waluyo",
    "Mirza": "DIMAS AJI MIRZA HAKIM",
    "Angga": "Kurnia Angga Dimas Pratama",
    "Ziddan": "Muhammad Ziddan Arrahman",
    "Rafif": "Rafif Ali Fahrezi",
    "Rahma": "Rahmatul Laila Nuur Arifah"
};

// MENAMPILKAN KARTU ANGGOTA
// Deskripsi tugas (opsional)
const groupInfo = {
    "Sekretaris": "Bekerja bersama Administrator dan Sekretaris Umum untuk menjalankan roda organisasi dalam hal pengembangan dan keberlanjutan UKM PCC.",
    "Bendahara": "Bertugas menjaga serta mengatur arus keuangan UKM PCC agar tetap berjalan dengan tertib dan teratur.",
    "Litbang": "Penelitian dan Pengembangan (Litbang) bertanggung jawab atas riset, inovasi, dan pengembangan potensi anggota serta organisasi UKM PCC.",
    "Divisi HRD": "Human Resource Development (HRD) berfokus pada pengembangan sumber daya manusia, pengelolaan anggota, dan peningkatan kapasitas internal organisasi.",
    "Divisi Humas": "Hubungan Masyarakat (Humas) bertugas menjalin dan menjaga relasi yang baik antara UKM PCC dengan pihak internal kampus maupun eksternal.",
    "Divisi KRT": "Kewirausahaan Rumah Tangga (KRT) memiliki tanggung jawab utama dalam mengelola kegiatan wirausaha, memelihara kebersihan dan tata ruang posko UKM PCC, serta mengoordinasikan sistem peminjaman dan perawatan inventaris organisasi.",
    "Departemen Multimedia": "Departemen Multimedia memfokuskan diri pada desain grafis, editing video, dan produksi konten visual kreatif untuk mendukung kegiatan UKM PCC.",
    "Departemen Network": "Departemen Network bertanggung jawab dalam perancangan, pengelolaan, dan pemeliharaan infrastruktur jaringan, serta riset terkait teknologi keamanan dan jaringan komputer.",
    "Divisi Redaksi": "Divisi Redaksi memiliki tugas pokok untuk merancang, menyunting, dan mendistribusikan publikasi resmi UKM PCC, termasuk namun tidak terbatas pada penerbitan artikel, rilis berita kegiatan, dan kampanye promosi.",
    "Departemen Software": "Dibawah naungan divisi workshop untuk memberikan pelatihan di bidang pengembangan software dan bertanggung jawab mengembangkan dan memelihara software termasuk aplikasi internal dan proyek pengembangan perangkat lunak.",
    "Divisi Workshop": "Bertanggung jawab untuk merencanakan, mengorganisir, dan melaksanakan berbagai workshop dan pelatihan yang bertujuan untuk meningkatkan keterampilan anggota UKM PCC dalam bidang teknologi dan komputer."
};

function createCard(member) {
    const name = member[0];
    const initials = name.split(" ").map(word => word[0])
        .slice(0, 2).join("").toUpperCase();
    const file = memberPhotos[name];
    const photo = file
        ? `<img src="assets/pengurus/${encodeURIComponent(file)}.webp"
               alt="Foto ${name}" loading="lazy" onerror="this.remove()">`
        : "";

    return `
        <div class="org-card">
            <div class="org-avatar">${initials}${photo}</div>
            <h4>${name}</h4>
            <p>${member[1]}</p>
        </div>`;
}

function createGroup(group, extraClass = "") {
    const info = groupInfo[group.group];
    return `
        <div class="org-group ${extraClass}">
            <h3>${group.group}</h3>
            ${info ? `<p class="org-info">${info}</p>` : ""}
            <div class="org-members">
                ${group.members.map(createCard).join("")}
            </div>
        </div>`;
}

const organizationContainer = document.getElementById(
    "organization-container"
);

if (organizationContainer) {
    const topGroups = organizationData.slice(0, 2);
    const otherGroups = organizationData.slice(2);

       organizationContainer.innerHTML = `
        <div class="org-top">
            ${topGroups.map(group => createGroup(group)).join("")}
        </div>

        <div class="org-nav">
            <button class="org-arrow" data-step="-1" aria-label="Sebelumnya">‹</button>
            <h3 class="org-title"></h3>
            <button class="org-arrow" data-step="1" aria-label="Berikutnya">›</button>
        </div>

        <div class="org-slides">
            ${otherGroups.map(group => createGroup(group, "org-slide")).join("")}
        </div>

        <div class="org-dots">
            ${otherGroups.map(group =>
                `<button class="org-dot" aria-label="${group.group}"></button>`
            ).join("")}
        </div>`;

    const slides = organizationContainer.querySelectorAll(".org-slide");
    const dots = organizationContainer.querySelectorAll(".org-dot");
    let current = 0;

    function showSlide(index) {
        const keKiri = index < current;
        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === current);
            slide.classList.toggle("dari-kiri", keKiri);
        });
        dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
        organizationContainer.querySelector(".org-title").textContent =
        otherGroups[current].group;
    }

    organizationContainer.querySelectorAll(".org-arrow").forEach(button => {
        button.addEventListener("click", () =>
            showSlide(current + Number(button.dataset.step)));
    });

    dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));

    // Geser dengan jari di HP
    const area = organizationContainer.querySelector(".org-slides");
    let startX = 0;

    area.addEventListener("touchstart", e => {
        startX = e.touches[0].clientX;
    });

    area.addEventListener("touchend", e => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) {
            showSlide(current + (dx < 0 ? 1 : -1));
        }
    });

    showSlide(0);
}
// PERBESAR FOTO GALERI
const lightbox = document.createElement("dialog");
lightbox.className = "lightbox";
lightbox.innerHTML = `<img alt=""><p></p>`;
document.body.appendChild(lightbox);

document.querySelectorAll(".gallery-item").forEach(item => {
    item.addEventListener("click", () => {
        const foto = item.querySelector("img");
        lightbox.querySelector("img").src = foto.src;
        lightbox.querySelector("img").alt = foto.alt;
        lightbox.querySelector("p").textContent =
            item.dataset.caption + " (klik untuk menutup)";
        lightbox.showModal();
    });
});

lightbox.addEventListener("click", () => lightbox.close());

// SLIDE KEGIATAN
const track = document.querySelector("#activities .activity-container");

if (track) {
    const nav = document.createElement("div");
    nav.className = "activity-nav";
    nav.innerHTML = `
        <button class="org-arrow" data-arah="-1" aria-label="Kegiatan sebelumnya">‹</button>
        <button class="org-arrow" data-arah="1" aria-label="Kegiatan berikutnya">›</button>`;
    track.after(nav);

    let timer;

    function geser(arah) {
        const kartu = track.querySelector(".activity-card");
        const jarak = kartu.offsetWidth + parseFloat(getComputedStyle(track).columnGap);
        const ujung = track.scrollWidth - track.clientWidth;

        if (arah > 0 && track.scrollLeft >= ujung - 5) {
            track.scrollTo({ left: 0, behavior: "smooth" });
        } else if (arah < 0 && track.scrollLeft <= 5) {
            track.scrollTo({ left: ujung, behavior: "smooth" });
        } else {
            track.scrollBy({ left: arah * jarak, behavior: "smooth" });
        }
    }

    function berhenti() {
        clearInterval(timer);
    }

    function mulai() {
        berhenti();
        timer = setInterval(() => geser(1), 9000); // 9000 = 9 detik
    }

    nav.querySelectorAll("button").forEach(tombol => {
        tombol.addEventListener("click", () => {
            geser(Number(tombol.dataset.arah));
            mulai(); // hitung ulang 9 detik
        });
    });

    // Jeda saat kursor di atas kartu atau saat digeser jari
    track.addEventListener("pointerenter", e => {
        if (e.pointerType === "mouse") berhenti();
    });
    track.addEventListener("pointerleave", e => {
        if (e.pointerType === "mouse") mulai();
    });
    track.addEventListener("touchstart", berhenti);
    track.addEventListener("touchend", mulai);

    mulai();
}
// GULIRAN LEBIH LAMBAT DAN HALUS
const KECEPATAN = 0.6;   // makin kecil, makin berat (0.3 - 1)
const KELEMBUTAN = 0.08; // makin kecil, makin lama meluncur (0.05 - 0.2)

let target = 0;
let posisi = 0;
let animasi = null;

function meluncur() {
    posisi += (target - posisi) * KELEMBUTAN;
    if (Math.abs(target - posisi) < 1) posisi = target;

    window.scrollTo({ top: posisi, behavior: "instant" });
    animasi = posisi === target ? null : requestAnimationFrame(meluncur);
}

function hentikanLuncuran() {
    cancelAnimationFrame(animasi);
    animasi = null;
}

window.addEventListener("wheel", e => {
    const zoom = e.ctrlKey;
    const kesamping = e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const fotoTerbuka = document.querySelector("dialog[open]");
    const kurangiGerak = matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (zoom || kesamping || fotoTerbuka || kurangiGerak) return;

    e.preventDefault();

    if (!animasi) target = posisi = window.scrollY;

    const jarak = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    const batas = document.documentElement.scrollHeight - window.innerHeight;
    target = Math.max(0, Math.min(batas, target + jarak * KECEPATAN));

    if (!animasi) animasi = requestAnimationFrame(meluncur);
}, { passive: false });

// Berhenti meluncur saat menu diklik atau keyboard dipakai
window.addEventListener("mousedown", hentikanLuncuran);
window.addEventListener("keydown", hentikanLuncuran);

// ANIMASI MUNCUL DAN HILANG PADA GALERI
const pengamatGaleri = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.intersectionRatio >= 0.2) {
            entry.target.classList.add("muncul");
        } else if (!entry.isIntersecting) {
            entry.target.classList.remove("muncul");
        }
    });
}, { threshold: [0, 0.2] });

document.querySelectorAll("#gallery .gallery-item").forEach(item => {
    item.classList.add("animasi-foto");
    pengamatGaleri.observe(item);
});