# fremmed.

Anonim, bire bir yazılı sohbet. İsim yok, fotoğraf yok. Rastgele iki yabancı yazışır; isteyen adını sohbette söyler.
iPhone, Samsung ve iPad için mobil öncelikli; ana ekrana uygulama gibi eklenebilir (PWA).

## Özellikler
- Cinsiyet ve tercih seçimi, en fazla 5 ilgi alanı, 80 karakterlik bio
- Gerçek zamanlı P2P sohbet (PeerJS / WebRTC), kendi sunucun gerekmez
- Geç, Bildir & engelle (engelleme o cihazda saklanır)
- "Yazıyor…" göstergesi, ses, karanlık mod, TR / EN / DA
- Çevrimiçi kimse yoksa açıkça etiketlenmiş demo bot

## GitHub Pages'te yayınlama
1. Yeni bir repo aç (ör. `fremmed`) ve bu klasördeki her şeyi yükle.
2. Settings → Pages → Branch: `main`, klasör: `/ (root)` → Save.
3. Birkaç dakika sonra `https://<kullanıcıadın>.github.io/fremmed/` adresinde açılır.
4. Telefonda: Safari → Paylaş → Ana Ekrana Ekle (iPhone/iPad), Chrome → ⋮ → Ana ekrana ekle (Samsung).

## Sınırlar
- Eşleştirme PeerJS'in ücretsiz genel sunucusunu kullanır; aynı anda az kişi varsa eşleşme sürebilir.
- "Online sayacı" ve "3 bildirimde ban" gibi şeyler merkezi bir sunucu ister (ör. Firebase / Supabase). Engelleme şu an cihaz bazlıdır.
- Sadece 18+. Yayınlamadan önce kendi kullanım şartlarını ve gizlilik metnini ekle.
