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

// Flashcard tıklama
const kart = document.querySelector("#ornekKart");

if (kart !== null) {
    kart.addEventListener("click", function () {
        kart.classList.toggle("cevrildi");
    });
}

// Görev tamamlama
let tamamlanan = 0;

const gorevDurum = document.querySelector("#gorevDurum");
const satir1 = document.querySelector("#satir1");
const btn1 = document.querySelector("#btn1");
const satir2 = document.querySelector("#satir2");
const btn2 = document.querySelector("#btn2");
const satir3 = document.querySelector("#satir3");
const btn3 = document.querySelector("#btn3");

if (btn1 !== null) {
    btn1.addEventListener("click", function () {
        satir1.classList.toggle("tamamlandi");

        if (satir1.classList.contains("tamamlandi")) {
            tamamlanan = tamamlanan + 1;
            btn1.textContent = "Geri Al";
        } else {
            tamamlanan = tamamlanan - 1;
            btn1.textContent = "Tamamla";
        }

        gorevDurum.textContent = "3 görevden " + tamamlanan + " tanesi tamamlandı.";
    });

    btn2.addEventListener("click", function () {
        satir2.classList.toggle("tamamlandi");

        if (satir2.classList.contains("tamamlandi")) {
            tamamlanan = tamamlanan + 1;
            btn2.textContent = "Geri Al";
        } else {
            tamamlanan = tamamlanan - 1;
            btn2.textContent = "Tamamla";
        }

        gorevDurum.textContent = "3 görevden " + tamamlanan + " tanesi tamamlandı.";
    });

    btn3.addEventListener("click", function () {
        satir3.classList.toggle("tamamlandi");

        if (satir3.classList.contains("tamamlandi")) {
            tamamlanan = tamamlanan + 1;
            btn3.textContent = "Geri Al";
        } else {
            tamamlanan = tamamlanan - 1;
            btn3.textContent = "Tamamla";
        }

        gorevDurum.textContent = "3 görevden " + tamamlanan + " tanesi tamamlandı.";
    });
}