const aktif_kullanici=JSON.parse(localStorage.getItem("aktifkullanici"));
const menu_liste=document.querySelector("nav ul");

if (aktif_kullanici!==null && menu_liste!==null) {
    const giris_link=document.querySelector('nav ul li a[href="giris.html"]');
    const kayit_link=document.querySelector('nav ul li a[href="kayitol.html"]');
    giris_link.parentElement.style.display="none";
    kayit_link.parentElement.style.display="none";
   
    const kullanici_li=document.createElement("li");
    kullanici_li.textContent="Merhaba, " + aktif_kullanici.ad;

    const profil_li=document.createElement("li");
    const profil_link=document.createElement("a");
    profil_link.href="profil.html";
    profil_link.textContent="Profil";
    profil_li.appendChild(profil_link);

    const cikis_li=document.createElement("li");
    const cikis_link=document.createElement("a");
    cikis_link.href="#";
    cikis_link.textContent="Çıkış yap";

    cikis_link.addEventListener("click", function (x) {
        x.preventDefault();
        localStorage.removeItem("aktifkullanici");
        alert("Çıkış yapıldı.");
        window.location.href="giris.html";
    });

    cikis_li.appendChild(cikis_link);
    menu_liste.appendChild(kullanici_li);
    menu_liste.appendChild(profil_li);
    menu_liste.appendChild(cikis_li);

}

