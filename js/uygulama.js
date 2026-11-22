// Karanlık mod düğmesi
const temaDugmesi = document.querySelector("#tema");

temaDugmesi.addEventListener("click", function () {
    document.body.classList.toggle("karanlik");

    if (document.body.classList.contains("karanlik")) {
        temaDugmesi.textContent = "Aydınlık";
    } else {
        temaDugmesi.textContent = "Karanlık";
    }
});

// Ana sayfadaki Pomodoro sayacı
let pomodoroSayisi = 0;

const sayiEkrani = document.querySelector("#pomodoroSayi");
const durumYazisi = document.querySelector("#pomodoroDurum");
const artir = document.querySelector("#artir");
const azalt = document.querySelector("#azalt");
const sifirla = document.querySelector("#sifirla");

// Sayaç sadece index.html sayfasında olduğu için kontrol ediyoruz
if (artir !== null) {
    artir.addEventListener("click", function () {
        pomodoroSayisi = pomodoroSayisi + 1;
        sayiEkrani.textContent = pomodoroSayisi;
        durumYazisi.textContent = "Bugün " + pomodoroSayisi + " pomodoro tamamlandı.";
    });

    azalt.addEventListener("click", function () {
        if (pomodoroSayisi > 0) {
            pomodoroSayisi = pomodoroSayisi - 1;
            sayiEkrani.textContent = pomodoroSayisi;

            if (pomodoroSayisi === 0) {
                durumYazisi.textContent = "Henüz oturum tamamlanmadı.";
            } else {
                durumYazisi.textContent = "Bugün " + pomodoroSayisi + " pomodoro tamamlandı.";
            }
        }
    });

    sifirla.addEventListener("click", function () {
        pomodoroSayisi = 0;
        sayiEkrani.textContent = pomodoroSayisi;
        durumYazisi.textContent = "Henüz oturum tamamlanmadı.";
    });
}