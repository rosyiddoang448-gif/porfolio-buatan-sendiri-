// Animasi Teks Ketik (Typing Animation)
const textAnimation = document.querySelector('.text-animation');

const textLoad = () => {
    // Array urutan teks
    const texts = ["Web Designer", "Frontend Developer", "UI/UX Designer"]; 
    let textIndex = 0;

    const type = () => {
        textAnimation.textContent = texts[textIndex];
        textIndex = (textIndex + 1) % texts.length; // Pindah ke teks berikutnya
    }

    // Panggil type() setiap 4 detik (4000ms)
    type();
    setInterval(type, 4000); 
}

textLoad();

// --- Tambahan: Animasi Scroll (Optional) ---
// Jika Anda ingin animasi slideRight/slideLeft pada Contact Section terjadi saat di-scroll,
// Anda memerlukan Intersection Observer API. Untuk saat ini, animasi akan langsung berjalan
// saat halaman dimuat, sesuai kode CSS yang ada.



document.addEventListener('DOMContentLoaded', () => {
    // ... Kode JS untuk animasi Skills dan Project yang sudah ada ...

    // --- Fungsionalitas Menu Burger ---
    const menuIcon = document.getElementById('menuIcon');
    const navLinks = document.getElementById('navLinks');

    // Toggle menu saat ikon diklik
    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Opsional: Ganti ikon dari 'bars' menjadi 'times' saat terbuka
        const icon = menuIcon.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Tutup menu saat link navigasi diklik (Single Page App)
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                menuIcon.querySelector('i').classList.remove('fa-times');
                menuIcon.querySelector('i').classList.add('fa-bars');
            }
        });
    });
});


document.addEventListener('DOMContentLoaded', () => {
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            // Dapatkan posisi mouse relatif terhadap kartu
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Hitung nilai rotasi (semakin dekat ke tengah, semakin kecil rotasinya)
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Hitung persentase perbedaan dari pusat
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            // Tentukan sudut rotasi (misalnya maksimal 5 derajat)
            const rotateY = deltaX * 5; 
            const rotateX = deltaY * -5; // Rotasi X dibalik
            
            // Terapkan transform, memberi ilusi 3D ringan
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            // Kembalikan ke posisi awal saat mouse keluar
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(-10px)`; 
            // Catatan: Tambahkan translateY(-10px) agar animasi hover CSS tetap ada saat transisi 3D hilang
        });
        
        // Atur posisi awal agar konsisten dengan hover CSS
        card.style.transition = 'transform 0.4s ease, box-shadow 0.4s ease';
    });
});


// bagian yang ke du JS
// Nilai keliling lingkaran (Circumference) untuk lingkaran dengan radius 45px (2 * π * 45)
const CIRCUMFERENCE = 2 * Math.PI * 45; 

// Fungsi untuk menganimasikan Horizontal Bar
function animateHorizontalBar(entry) {
    const fill = entry.target.querySelector('.progress-fill');
    const progress = entry.target.getAttribute('data-progress');

    // Mengatur lebar bar progres sesuai data-progress
    fill.style.width = progress + '%';
    // Menghapus atribut 'data-progressed' agar animasi tidak terulang saat gulir balik
    entry.target.setAttribute('data-progressed', 'true'); 
}

// Fungsi untuk menganimasikan Circular Bar
function animateCircularBar(entry) {
    const percent = parseInt(entry.target.getAttribute('data-percent'));
    const circle = entry.target.querySelector('.ring-fill');
    
    // Menghitung offset (jarak yang tidak terisi)
    const offset = CIRCUMFERENCE - (percent / 100) * CIRCUMFERENCE;
    
    // Mengatur stroke-dashoffset untuk menganimasikan lingkaran
    circle.style.strokeDashoffset = offset;
    // Menghapus atribut 'data-progressed'
    entry.target.setAttribute('data-progressed', 'true'); 
}

// Observer untuk Horizontal Bar
const horizontalObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        // Hanya animasi jika elemen terlihat dan belum dianimasikan
        if (entry.isIntersecting && !entry.target.hasAttribute('data-progressed')) {
            animateHorizontalBar(entry);
        }
    });
}, { threshold: 0.5 }); // Animasi mulai saat 50% elemen terlihat

// Observer untuk Circular Bar
const circularObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.hasAttribute('data-progressed')) {
            animateCircularBar(entry);
        }
    });
}, { threshold: 0.5 });

// Panggil fungsi untuk semua skill saat dokumen dimuat
document.addEventListener('DOMContentLoaded', () => {
    // 1. Inisialisasi Technical Skills
    const horizontalItems = document.querySelectorAll('.technical-skills .skill-item');
    horizontalItems.forEach(item => {
        horizontalObserver.observe(item);
    });
    
    // 2. Inisialisasi Professional Skills
    const circularItems = document.querySelectorAll('.professional-skills .circular-item');
    // Setel nilai awal offset (tersembunyi 100%) sebelum animasi
    circularItems.forEach(item => {
        const circle = item.querySelector('.ring-fill');
        circle.style.strokeDasharray = CIRCUMFERENCE;
        circle.style.strokeDashoffset = CIRCUMFERENCE; // Sembunyikan sepenuhnya
        circularObserver.observe(item);
    });
});