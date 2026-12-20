
const profil_form=document.querySelector("#profil_form");
const profil_ad=document.querySelector("#profil_ad");
const profil_soyad=document.querySelector("#profil_soyad");
const profil_email=document.querySelector("#profil_email");
const profil_telno=document.querySelector("#profil_telno");
const profil_adres=document.querySelector("#profil_adres");

const sifre_form=document.querySelector("#sifre_form");
const eski_sifre=document.querySelector("#eski_sifre");
const yeni_sifre=document.querySelector("#yeni_sifre");
const yeni_sifre_tekrar=document.querySelector("#yeni_sifre_tekrar");

profil_ad.value=aktif_kullanici.ad;
profil_soyad.value=aktif_kullanici.soyad;
profil_email.value=aktif_kullanici.email;
profil_telno.value=aktif_kullanici.telno;
profil_adres.value=aktif_kullanici.adres;

profil_form.addEventListener("submit", function (x) {
    x.preventDefault();

    const yeni_ad=profil_ad.value.trim();
    const yeni_soyad=profil_soyad.value.trim();
    const yeni_email=profil_email.value.trim().toLowerCase();
    const yeni_telno=profil_telno.value.trim();
    const yeni_adres=profil_adres.value.trim();
    const eski_email=aktif_kullanici.email;

    let kullanicilar=JSON.parse(localStorage.getItem("kullanicilar"));

    if (kullanicilar===null) {
        kullanicilar=[];
    }

    for (let i=0; i<kullanicilar.length; i++) {
        if (kullanicilar[i].email===yeni_email && kullanicilar[i].email!==eski_email) {
            alert(("Bu e-posta zaten kayıtlı."));
            return;
        }
    }

    let guncel_kullanici;

    for (let i=0; i<kullanicilar.length; i++) {
        if (kullanicilar[i].email===eski_email) {
            kullanicilar[i].ad=yeni_ad;
            kullanicilar[i].soyad=yeni_soyad;
            kullanicilar[i].email=yeni_email;
            kullanicilar[i].telno=yeni_telno;
            kullanicilar[i].adres=yeni_adres;
            guncel_kullanici=kullanicilar[i];
            break;
        }
    }

    localStorage.setItem("kullanicilar", JSON.stringify(kullanicilar));
    localStorage.setItem("aktifkullanici", JSON.stringify(guncel_kullanici));

    alert("Profil bilgileriniz güncellendi.");
    window.location.reload();

});

sifre_form.addEventListener("submit", function (x) {
    x.preventDefault();

    const girilen_eski_sifre=eski_sifre.value;
    const girilen_yeni_sifre=yeni_sifre.value;
    const girilen_yeni_tekrar=yeni_sifre_tekrar.value;

    const kullanicilar=JSON.parse(localStorage.getItem("kullanicilar"));

    let kullanici_index;
    for (let i=0; i<kullanicilar.length; i++) {
        if (kullanicilar[i].email===aktif_kullanici.email) {
            kullanici_index=i;
            break;
        }
    }
    if (girilen_eski_sifre!==kullanicilar[kullanici_index].sifre) {
        alert("Eski şifreniz hatalı.");
        return;
    }
    if (girilen_yeni_sifre.length<6) {
        alert("Yeni şifre en az 6 karakter olmalı.");
        return;
    }
    if (girilen_yeni_sifre!==girilen_yeni_tekrar) {
        alert("Yeni şifreler birbiriyle uyuşmuyor.");
        return;
    }

    kullanicilar[kullanici_index].sifre=girilen_yeni_sifre;
    localStorage.setItem("kullanicilar", JSON.stringify(kullanicilar));

    aktif_kullanici.sifre=girilen_yeni_sifre;
    localStorage.setItem("aktifkullanici", JSON.stringify(aktif_kullanici));

    sifre_form.reset();
    alert("Şifreniz başarıyla güncellendi.");
});