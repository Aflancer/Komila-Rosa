# ASCII Rose · KOMILA

Arxivni yangi papkaga oching. VS Code orqali package.json turgan papkada terminalni oching.

```powershell
npm.cmd ci
npm.cmd run dev
```

Terminaldagi Local havolasini oching. Sichqoncha bilan aylantiring, g‘ildirak bilan yaqinlashtiring. Qayta ochish tugmasi gul animatsiyasini takrorlaydi.

## Musiqa

Audio arxivga kiritilmagan. ＋ tugmasi qurilmadan fayl tanlaydi. U faqat shu sahifada ijro etiladi, serverga yuklanmaydi. Sahifa yangilansa, qayta tanlash kerak.

Hamma uchun musiqa qo‘shish uchun tarqatishga ruxsatingiz bor MP3 faylni public/music/rose.mp3 sifatida saqlang. Fayl nomi kichik harflarda bo‘lsin. Musiqa tugmasini bosing. Birinchi ijroda gul qayta ochiladi. Ovoz balandligini src/music.js ichidagi audio.volume orqali o‘zgartiring.

## Kod

- src/rose.js gulbarglarning ikki holatini hisoblaydi.
- src/stem.js ichida axis(t) poyaning markazini beradi. leaf(at, a, length, width) bargning poyadagi balandligi, radianlarda yo‘nalishi, uzunligi va enini belgilaydi.
- src/config.js ichida harflar, yozuv, ovoz balandligi va ochilish vaqtini sozlang.
- src/main.js kamera va harakatni boshqaradi.

## GitHub Pages

GitHub repozitoriysida Settings → Pages → Source → GitHub Actions ni tanlang. Loyiha ildizidagi fayllarni, jumladan .github katalogi va package-lock.json ni main tarmog‘iga yuboring. Actions bo‘limida Rose Pages jarayonini kuzating. Kerak bo‘lsa Run workflow orqali ishga tushiring. Sayt dist papkasidan joylanadi. public ichidagi barcha fayllar saytda ochiq bo‘ladi.

Mahalliy tekshiruv uchun npm.cmd run build va npm.cmd run preview buyruqlarini bajaring.

## Animatsiya va musiqa

Poya va barglar o‘sadi, g‘uncha 4-soniyadan 12-soniyagacha ochiladi. Keyin yozuv chiqadi. 14- va 18-soniyalarda ikkita tashqi gulbarg uziladi. Yozuvni src/config.js ichidagi message maydonida tahrirlang. Ochilish tugaydigan vaqt growth + bloomDuration yig‘indisiga teng.

Musiqa yoqilsa, sahna audio vaqtiga bog‘lanadi. Pauza gulni ham to‘xtatadi. Qayta ochish musiqa yoqilganida ikkisini ham boshiga qaytaradi. Audio takrorlansa ham gul ochiq qoladi. Ekrandagi mayda harflar audio chastotalariga qarab yorishadi.
