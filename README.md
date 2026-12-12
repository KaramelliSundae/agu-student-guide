# AGÜ Öğrenci Tanıtım Platformu · Student-Built Guide

Abdullah Gül Üniversitesi (AGÜ) aday öğrencileri için AGÜ öğrencileri tarafından hazırlanmış modern, minimal tanıtım ve soru-cevap platformu prototipi.

## Özellikler
- **AGÜ Kurumsal Teması:** Resmi AGÜ SVG logoları, koyu AGÜ kırmızısı (`#9E121A`) + lacivert (`#1B365D`) minimal tasarım, vektörel SVG açılış animasyonu ve kaydırmaya duyarlı menü.
- **Fakülteler & *Tercih Meselesi 2026* Röportajları:** 5 fakülte, 13 lisans bölümü + Kampüs & Genel kategorisinde 24 gerçek YouTube röportajı.
- **Altyazı Tabanlı Tıklanabilir Soru Zaman Damgaları:** Her röportajın yanında yer alan sorulara tıklandığında video doğrudan ilgili saniyeye atlar.
- **Modern Soru-Cevap (Forum) & Hesap Sistemi:** Kayıt olma, giriş yapma, soru sorma, yanıtlama ve oy verme (yerelde Express API + JSON DB, GitHub Pages üzerinde otomatik tarayıcı `localStorage` desteği).
- **Tam TR / EN Dil Desteği.**

## Yerelde Çalıştırma
```bash
npm install
npm run dev
```
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3001`
- Demo Hesap: `demo@agu.edu.tr` / `agu2026`
