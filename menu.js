// =====================================================================
//  ÜRÜNLER, FİYATLAR, KAMPANYALAR VE FOTOĞRAFLAR ARTIK GOOGLE TABLOSUNDAN GELİR.
//  Günlük değişiklikler için bu dosyaya dokunmaya gerek yok; tabloyu düzenle.
//  Tablo sütunları: Kategori, Ürün, Açıklama, Fiyat, Durum, Resim
//  Resim: Google Drive'daki fotoğrafın paylaşım linki ("Bağlantıya sahip olan herkes" açık olmalı).
//
//  Tablo dükkân sahibinin Google hesabında. Paylaşımı "Bağlantıya sahip olan herkes: Görüntüleyen"
//  olarak kalmalı; kapatılırsa menü güncellenmez, "Düzenleyen" yapılırsa herkes menüyü değiştirebilir.
window.SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/1yVQgWMsVhgnhL4hXT2SCMvmgFXA2TX0_0mPJWTs1Vko/export?format=csv&gid=0";
//
//  Aşağıdaki MENU ve CAMPAIGNS sadece YEDEK: tablo hiç açılamazsa ve
//  telefon menüyü daha önce hiç görmemişse bunlar gösterilir.
//
//  DİKKAT: Aşağıdaki ürünler ve fiyatlar ÖRNEKTİR.
//
//  - Fiyatı değiştirmek için "price" sayısını değiştir.
//    Fiyat henüz belli değilse price satırını hiç yazma; ürün fiyatsız görünür.
//  - Ürün bittiyse  available: false  yaz (fiyatın üstü çizilir, "bugün yok" yazar).
//  - "desc" isteğe bağlı: ürünün içeriği.
//  - "img" isteğe bağlı: images/ klasörüne koyduğun fotoğrafın yolu, örn. "images/kasarli.jpg".
// =====================================================================

window.SHOP = {
  name: "Koza Tost",
  logo: "images/logo.png",
  currency: "₺"
};

// Kampanyalar menünün en üstünde ayrı bir kutuda görünür.
// Kampanya yoksa listeyi boş bırak:  window.CAMPAIGNS = [];
window.CAMPAIGNS = [
  { name: "Tost + Çay", desc: "Herhangi bir tost ve bir çay", price: 150 }
];

window.MENU = [
  {
    category: "Tostlar",
    items: [
      { name: "Kaşarlı Tost", desc: "Bol kaşar", price: 120 },
      { name: "Sucuklu Kaşarlı Tost", desc: "Sucuk, kaşar", price: 150 },
      { name: "Karışık Tost", desc: "Sucuk, salam, kaşar, domates", price: 165 },
      { name: "Ayvalık Tostu", desc: "Sucuk, salam, kaşar, turşu, domates, ketçap, mayonez", price: 190 },
      { name: "Beyaz Peynirli Tost", desc: "Beyaz peynir, domates, kekik", price: 130 },
      { name: "Kavurmalı Tost", desc: "Kavurma, kaşar", price: 220 }
    ]
  },
  {
    category: "Yanına",
    items: [
      { name: "Patates Kızartması", price: 75 },
      { name: "Turşu Tabağı", price: 40 }
    ]
  },
  {
    category: "Sıcak İçecekler",
    items: [
      { name: "Çay", price: 20 },
      { name: "Türk Kahvesi", price: 60 },
      { name: "Filtre Kahve", price: 80 }
    ]
  },
  {
    category: "Soğuk İçecekler",
    items: [
      { name: "Ayran", price: 35 },
      { name: "Limonata", desc: "Ev yapımı", price: 60 },
      { name: "Soğuk Kahve", price: 95 },
      { name: "Kola", desc: "33 cl", price: 50 },
      { name: "Su", price: 15 },
      { name: "Taze Portakal Suyu", price: 90, available: false }
    ]
  }
];
