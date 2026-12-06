const urunler=[
    {
        ad:"Bebek Tulumu",
        aciklama:"Miniklerin hassas cildi için en yumuşak iplerle sevgiyle örülen el yapımı bebek tulumumuz; bebeğinizi sıcacık tutarken esnek yapısıyla rahatça hareket etmesini sağlar. Hem günlük kullanım hem de en özel anlar için şık ve konforlu bir seçim!",
        fiyat:500,
        resim:"resim/Bebek Kıyafeti.jpg",
        alt:"El Örgüsü Bebek Tulumu"
    },
    {
        ad:"Örgü Terlik",
        aciklama:"Evde keyifli anlar için tasarlanan bu el emeği terlikler, yumuşak yapısıyla kış aylarında sıcak bir konfor sunar. Hafif ve esnek dokusu sayesinde gün boyu ayağınızdan çıkarmak istemeyeceğiniz şık bir ev aksesuarı!",
        fiyat:300,
        resim:"resim/Örgü Terlik.jpg",
        alt:"El Örgüsü Terlik"
    },
    {
        ad:"Örgü Lale Buketi",
        aciklama:"Hiç solmayan zarafet! Canlı renkleri ve titiz tığ işi detaylarıyla özenle hazırlanan el örgüsü lale buketimiz, sevdiklerinize ömür boyu saklayabilecekleri anılar armağan etmek için tasarlandı. Özel günlerinize neşe katacak zamansız bir hediye seçeneği.",
        fiyat:250,
        resim:"resim/Örgü Lale Buketi.jpg",
        alt:"Örgü Lale Buketi"
    },
    {
        ad:"Örgü Lilyum Buketi",
        aciklama:"Zarafetini asla kaybetmeyen el emeği bir dokunuş! İnce tığ işi detaylarıyla tek tek hazırlanan el örgüsü lilyum buketimiz, yaşam alanlarınıza şıklık katmak ve sevdiklerinize kalıcı bir tebessüm bırakmak için tasarlandı. Solma derdi olmayan, zamansız bir hediye!",
        fiyat:250,
        resim:"resim/Örgü Lilyum Buketi.jpg",
        alt:"Örgü Lilyum Buketi"
    },
    {
        ad:"Örgü Orkide",
        aciklama:"Asla bakıma ihtiyaç duymayan, güzelliği hiçbir zaman solmayan el emeği saksı orkidemiz! Özenle örülen zarif çiçekleri ve şık saksı tasarımıyla evinizin ya da ofisinizin havasını anında değiştirir. Sevdiklerinize ömür boyu saklayabilecekleri çok özel bir masaüstü hediyesi.",
        fiyat:350,
        resim:"resim/Örgü Orkide.jpg",
        alt:"Örgü Orkide"
    },
    {
        ad:"Yılbaşı Çanı Anahatarlık",
        aciklama:"Yeni yılın tüm coşkusunu ve neşesini yanınızda taşıyın! Detaylı tığ işiyle örülen minik çan anahtarlığımız, hem çantalarınıza şirin bir dokunuş katıyor hem de yılbaşı ağaçlarınızda zarif bir süs olarak yerini alıyor. Yeni yıl ruhunu yansıtan sevimli ve kalıcı bir hediye!",
        fiyat:150,
        resim:"resim/Örgü Yılbaşı Çan Anahtarlık.jpg",
        alt:"Örgü Yılbaşı Çan Anahtarlık"
    },
    {
        ad:"Yılbaşı Çorap Anahtarlık",
        aciklama:"Kışın en sevimli detayını tarzınıza yansıtın! Minik yılbaşı çorabı formunda özenle örülen bu el yapımı anahtarlık, ister günlük çantalarınızda renkli bir detay ister çam ağacınızda nostaljik bir süs olarak kullanabileceğiniz çok neşeli bir hediye seçeneği.",
        fiyat:150,
        resim:"resim/Örgü Yılbaşı Çorap Anahtarlık.jpg",
        alt:"Örgü Yılbaşı Çorap Anahtarlık"
    }
];

const liste=document.querySelector("#urunliste");

let kart="";

for(let i=0; i<urunler.length;i++){
    kart=kart+ `
        <div class="urunkarti">
            <div class="urunresmi">
                <img src="${urunler[i].resim}" alt="${urunler[i].alt}">
            </div>
            <h3>${urunler[i].ad}</h3>
            <p class="urunaciklama">${urunler[i].aciklama}</p>
            <p class="urunfiyat">${urunler[i].fiyat}TL</p>
            <button class="sepete_ekle">Sepete Ekle</button>
        </div>
    `;}

liste.innerHTML=kart;

const buton=document.querySelectorAll(".sepete_ekle");

for (let i=0; i<buton.length;i++){
    buton[i].addEventListener("click", function () {
        const sepet_kayit=localStorage.getItem("sepet");
        let sepet=[];

        if (sepet_kayit){
            sepet=JSON.parse(sepet_kayit);
        }
        else{
            sepet=[];
        }

        const secilen_urun=urunler[i];
        let bulundu=false;

        for (let j=0; j<sepet.length; j++){

            if (sepet[j].ad===secilen_urun.ad){
                if (sepet[j].adet){
                    sepet[j].adet=sepet[j].adet+1;
                }
                else {
                    sepet[j].adet=2;
                }
                bulundu=true;
            }
        }

    if(!bulundu){
        sepet.push({
            ad:secilen_urun.ad,
            fiyat:secilen_urun.fiyat,
            resim:secilen_urun.resim,
            adet:1
        });
    }
        localStorage.setItem("sepet", JSON.stringify(sepet));
        buton[i].textContent = "Sepetinize eklendi";


    });



}
    
    

    
    
    
    
    



















