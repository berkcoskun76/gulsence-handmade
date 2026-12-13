const kayit_form=document.querySelector("#uye-kayit");

kayit_form.addEventListener("submit", function (x) {
    x.preventDefault();

    const ad=document.querySelector("#ad").value.trim();
    const soyad=document.querySelector("#soyad").value.trim();
    const email=document.querySelector("#email").value.trim().toLowerCase();
    const sifre=document.querySelector("#sifre").value;
    const telno=document.querySelector("#telno").value.trim();
    const cinsiyet=document.querySelector('input[name="cinsiyet"]:checked').value;
    const adres=document.querySelector("#adres").value.trim();
    const onay=document.querySelector("#onay").checked;

    if (sifre.length<6) {
        alert("Şifre en az 6 karakter olmalı.");
        return;
    }

    let kullanicilar=JSON.parse(localStorage.getItem("kullanicilar"));
    
    if (kullanicilar===null) {
        kullanicilar=[];
    }

    for (let i=0; i<kullanicilar.length; i++) {
        if (kullanicilar[i].email===email) {
            alert("Bu e-posta zaten kayıtlı.");
            return;
        }
    }

    const yeni_kullanici = {
        ad:ad,
        soyad:soyad,
        email:email,
        sifre:sifre,
        telno:telno,
        cinsiyet:cinsiyet,
        adres:adres
    };

    kullanicilar.push(yeni_kullanici);
    localStorage.setItem("kullanicilar", JSON.stringify(kullanicilar));
    alert("Kayıt başarılı! Giriş sayfasına yönlendiriliyorsunuz.");
    window.location.href="giris.html";

});
