const sepetim=document.querySelector("#sepetim");
const toplam=document.querySelector("#toplam");
const bosalt=document.querySelector("#sepeti_bosalt");
const sepet_kayit=localStorage.getItem("sepet");

let sepet=[];

if (sepet_kayit) {
  sepet=JSON.parse(sepet_kayit);
} 
else {
  sepet=[];
}

if (sepet.length===0){
    sepetim.innerHTML="<p>Sepetiniz boş.</p>";
    toplam.textContent="Toplam: 0 TL";
}
else{
    let kart="";
    let toplamtutar=0;

    for (let i=0;i<sepet.length;i++){
        const urun=sepet[i];
        const fiyat=Number(urun.fiyat);
        let adet=1;

        if (urun.adet){
            adet=Number(urun.adet);
        }
        const aratoplam=fiyat*adet;
        toplamtutar=toplamtutar+aratoplam;

        kart=kart + `
            <div class="sepet-urun">
                <img src="${urun.resim}" alt="${urun.ad}">
                <h3>${urun.ad}</h3>
                <p class="aratoplam">Ürünün Toplam Fiyatı: ${aratoplam} TL</p>
                <button type="button" class="azalt" data-index="${i}">-</button>
                <span>${adet}</span>
                <button type="button" class="arttir" data-index="${i}">+</button>
            </div>
        `;}
    sepetim.innerHTML=kart;

    const arttirbuton=document.querySelectorAll(".arttir");
    for (let i=0; i<arttirbuton.length; i++) {
        arttirbuton[i].addEventListener("click", function () {
            if (sepet[i].adet) {
                sepet[i].adet=sepet[i].adet+1;
            }
            else {
                sepet[i].adet=2;
            }

        localStorage.setItem("sepet", JSON.stringify(sepet));
        location.reload();
    });
}


    const azaltbuton=document.querySelectorAll(".azalt");

    for (let i=0; i<azaltbuton.length; i++) {
        azaltbuton[i].addEventListener("click", function () {
            if (sepet[i].adet) {
                sepet[i].adet=sepet[i].adet-1;
            } 
            else {
                sepet[i].adet=0;
            }
            if (sepet[i].adet<=0) {
                sepet.splice(i,1);
            }

        localStorage.setItem("sepet", JSON.stringify(sepet));
        location.reload();
    });
}


    toplam.textContent="Toplam: "+toplamtutar+" TL";

}

bosalt.addEventListener("click", function () {
    localStorage.removeItem("sepet");
    sepetim.innerHTML="<p>Sepetiniz boş.</p>";
    toplam.textContent="Toplam: 0 TL";
});
