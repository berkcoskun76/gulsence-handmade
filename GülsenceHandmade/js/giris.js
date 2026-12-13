const giris_form=document.querySelector("#uye-giris");

giris_form.addEventListener("submit", function (x) {
    x.preventDefault();

    const email=document.querySelector("#email").value.trim().toLowerCase();
    const sifre=document.querySelector("#sifre").value;

    let kullanicilar=JSON.parse(localStorage.getItem("kullanicilar"));

    if (kullanicilar===null) {
        kullanicilar=[];
    }

    let kullanici=null;

    for (let i=0; i<kullanicilar.length; i++) {
        if (kullanicilar[i].email === email && kullanicilar[i].sifre === sifre) {
            kullanici=kullanicilar[i];
            break;
        }
    }

    if (kullanici === null) {
        alert("E-posta veya şifre hatalı.");
        return;
    }

    localStorage.setItem("aktifkullanici", JSON.stringify(kullanici));
    alert("Hoş geldin " + kullanici.ad + "!");
    window.location.href = "index.html";
});

