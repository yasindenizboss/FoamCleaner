# Köpük Ustası

FoamCleaner, Canvas 2D ve Capacitor ile geliştirilmiş bir halı yıkama oyunudur. Web sürümünü denemek için aşağıdaki komutları çalıştırıp [oyunu aç](http://localhost:8173). İlerleme cihazda, uygulamanın kendi yerel deposunda tutulur. Web ve APK kayıtları ayrıdır.

```sh
npm ci
npm start
```

## Nasıl oynanır?

Oyna ile sipariş al. Parmağını halıda gezdirerek sabunu yay, köpüğü fırçala, durula ve kurut. Her aşamada alanın %97’si bitince araç otomatik değişir. Yıldızlar bitiş süresine göre verilir: bölüm süresinin %60’ı içinde 3, %80’i içinde 2, süre içinde 1 yıldız; sabun hedefi tutmazsa 1 yıldız düşer. Kazanç sipariş ücreti artı yıldız bonusudur (2 yıldız +75, 3 yıldız +150 coin). Her bölümün bir süresi vardır; süre dolunca bölüm başarısız olur ve Tekrar oyna ile aynı bölümü yeniden başlatabilir ya da ana menüye dönebilirsin. Sonuç ekranında önceki halini görmek için halıya basılı tut.

Mağazadan araçları geliştir. Son seviye otomatik çalışır. Su ve enerji zamanla yenilenir. Su bittiğinde süre ve durulama durur. 20 coin karşılığında depoyu doldurabilir veya ücretsiz su yenilenmesini bekleyebilirsin. Sabun bitince de iş ve süre durur; 40 coin ile sabun alabilir veya bir dakika bekleyip ücretsiz sabunla sürdürebilirsin. Her yeni bölüm bir puzzle parçası verir; dört parça bir dokuma motifinin kartını açar (Motifler). Ana menüde işletme adına dokunarak Ahmet’i işe alabilir, günlük görevi ve biriken kazancı alabilirsin. Çark yerel takvime göre gece yarısında yenilenir.

## Geliştirme

Kaynaklar www altında. Node.js 22+ ile npm ci çalıştır. npm start komutu Python 3 ile 8173 portundan sunar. Sunucu açıkken npx playwright install chromium ve npm test mobil tarayıcı akışını sınar. Bağımsız HTML için `node standalone.cjs`, su testi için ardından `node water-test.cjs` çalıştır. Mobil projeleri hazırlamak için `npx cap sync` çalıştır. Web dağıtımında önbelleği yenilemek için www/sw.js sürümünü artır.

Android için JDK 21, Android SDK 35 ve ANDROID_HOME gereklidir. android dizininde ./gradlew assembleDebug çalıştır. iOS için tam Xcode ile ios/App/App.xcodeproj açıp kendi imzalama takımını seç. Mağaza imzası ve dağıtım yapılandırması dahil değildir.

Oyun sesleri `www/clips.js` içinde yer alır. Kaynak videolar, ekran görüntüleri ve hazırlanan kurulum paketleri depoya dahil edilmez.
