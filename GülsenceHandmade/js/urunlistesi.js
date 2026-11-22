const urunler=[
    {
        ad:"Bebek Tulumu",
        aciklama:"Miniklerin hassas cildi için en yumuşak iplerle sevgiyle örülen el yapımı bebek tulumumuz; bebeğinizi sıcacık tutarken esnek yapısıyla rahatça hareket etmesini sağlar. Hem günlük kullanım hem de en özel anlar için şık ve konforlu bir seçim!",
        fiyat:"500TL",
        resim:"resim/Bebek Kıyafeti.jpg",
        alt:"El Örgüsü Bebek Tulumu"
    },
    {
        ad:"Örgü Terlik",
        aciklama:"Evde keyifli anlar için tasarlanan bu el emeği terlikler, yumuşak yapısıyla kış aylarında sıcak bir konfor sunar. Hafif ve esnek dokusu sayesinde gün boyu ayağınızdan çıkarmak istemeyeceğiniz şık bir ev aksesuarı!",
        fiyat:"300TL",
        resim:"resim/Örgü Terlik.jpg",
        alt:"El Örgüsü Terlik"
    },
    {
        ad:"Örgü Lale Buketi",
        aciklama:"Hiç solmayan zarafet! Canlı renkleri ve titiz tığ işi detaylarıyla özenle hazırlanan el örgüsü lale buketimiz, sevdiklerinize ömür boyu saklayabilecekleri anılar armağan etmek için tasarlandı. Özel günlerinize neşe katacak zamansız bir hediye seçeneği.",
        fiyat:"250TL",
        resim:"resim/Örgü Lale Buketi.jpg",
        alt:"Örgü Lale Buketi"
    },
    {
        ad:"Örgü Lilyum Buketi",
        aciklama:"Zarafetini asla kaybetmeyen el emeği bir dokunuş! İnce tığ işi detaylarıyla tek tek hazırlanan el örgüsü lilyum buketimiz, yaşam alanlarınıza şıklık katmak ve sevdiklerinize kalıcı bir tebessüm bırakmak için tasarlandı. Solma derdi olmayan, zamansız bir hediye!",
        fiyat:"250TL",
        resim:"resim/Örgü Lilyum Buketi.jpg",
        alt:"Örgü Lilyum Buketi"
    },
    {
        ad:"Örgü Orkide",
        aciklama:"Asla bakıma ihtiyaç duymayan, güzelliği hiçbir zaman solmayan el emeği saksı orkidemiz! Özenle örülen zarif çiçekleri ve şık saksı tasarımıyla evinizin ya da ofisinizin havasını anında değiştirir. Sevdiklerinize ömür boyu saklayabilecekleri çok özel bir masaüstü hediyesi.",
        fiyat:"350TL",
        resim:"resim/Örgü Orkide.jpg",
        alt:"Örgü Orkide"
    },
    {
        ad:"Yılbaşı Çanı Anahatarlık",
        aciklama:"Yeni yılın tüm coşkusunu ve neşesini yanınızda taşıyın! Detaylı tığ işiyle örülen minik çan anahtarlığımız, hem çantalarınıza şirin bir dokunuş katıyor hem de yılbaşı ağaçlarınızda zarif bir süs olarak yerini alıyor. Yeni yıl ruhunu yansıtan sevimli ve kalıcı bir hediye!",
        fiyat:"150TL",
        resim:"resim/Örgü Yılbaşı Çan Anahtarlık.jpg",
        alt:"Örgü Yılbaşı Çan Anahtarlık"
    },
    {
        ad:"Yılbaşı Çorap Anahtarlık",
        aciklama:"Kışın en sevimli detayını tarzınıza yansıtın! Minik yılbaşı çorabı formunda özenle örülen bu el yapımı anahtarlık, ister günlük çantalarınızda renkli bir detay ister çam ağacınızda nostaljik bir süs olarak kullanabileceğiniz çok neşeli bir hediye seçeneği.",
        fiyat:"150TL",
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
            <p class="urunfiyat">${urunler[i].fiyat}</p>
            <button class="sepete_ekle">Sepete Ekle</button>
        </div>
    `;}

liste.innerHTML=kart;

        
    
    
    
    
    
    
    
    



















