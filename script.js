function disableScroll() {
      scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

      window.onscroll = function () {
        window.scrollTo(scrollTop, scrollLeft);
      }
      rootElement.style.scrollBehavior = 'auto';
    }

    function enableScroll() {
      window.onscroll = function () { }
      rootElement.style.scrollBehavior = 'smooth';
    }
  disableScroll();
// ==========================================
// SCRIPT UTAMA - MENGGUNAKAN JQUERY & JS
// ==========================================

$(document).ready(function() {

    // 1. EFEK SCROLL HALUS KE ATAS
    $(window).scroll(function() {
        if ($(this).scrollTop() > 300) {
            $('#btnKembaliAtas').fadeIn();
        } else {
            $('#btnKembaliAtas').fadeOut();
        }
    });

    // 2. CONTOH INTERAKSI PADA HALAMAN KONTAK
    $('#ubahWarna').click(function() {
        $("#demoJQuery").toggleClass("bg-warning");
        $(this).text($(this).text() === "Ubah Warna Latar" ? "Kembalikan Warna" : "Ubah Warna Latar");
    });

    // 3. VALIDASI FORMULIR (Contoh Fungsi JS Murni)
    const form = document.getElementById('contactForm');
    if(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Terima kasih! Pesan Anda telah terkirim. (Demo Fungsi JavaScript)');
            this.reset();
        });
    }

    // 4. EFEK ANIMASI SAAT KARTU MUNCUL
    $(".destination-card").hover(
        function() { $(this).addClass('shadow-lg'); },
        function() { $(this).removeClass('shadow-lg'); }
    );

    // 5. POPUP SEDERHANA (Bisa dikembangkan)
    console.log("Website NusantaraVibe siap digunakan! Teknologi: HTML5, CSS3, Bootstrap, jQuery.");

});
