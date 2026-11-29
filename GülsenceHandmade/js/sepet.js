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
        toplamtutar=toplamtutar+fiyat;

        kart=kart + `
            <div class="sepet-urun">
                <img src="${urun.resim}" alt="${urun.ad}">
                <h3>${urun.ad}</h3>
                <p>${urun.fiyat} TL</p>
            </div>
        `;}
    sepetim.innerHTML=kart;
    toplam.textContent="Toplam: "+toplamtutar+" TL";

}

bosalt.addEventListener("click", function () {
    localStorage.removeItem("sepet");
    sepetim.innerHTML="<p>Sepetiniz boş.</p>";
    toplam.textContent="Toplam: 0 TL";
});
