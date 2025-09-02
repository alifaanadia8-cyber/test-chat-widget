// Pesan saat web dibuka
alert("Terima kasih telah membuka web kami 😊");

// Efek animasi tambahan (contoh kecil)
document.addEventListener("DOMContentLoaded", function() {
    const header = document.getElementById("header");
    header.style.opacity = "0";
    header.style.transition = "opacity 1.5s ease-in-out";

    setTimeout(() => {
        header.style.opacity = "1";
    }, 300);
});
