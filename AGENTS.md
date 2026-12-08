<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## İZSER yayın öncesi doğrulama ve yayın onayı

Aşama 1 şehir testleri geliştirme öncesi doğrulamadır. Aşama 2–10 tamamlandığında Aşama 11 toplu yayın öncesi testlerini ayrı test backend’i ve veritabanında yürüt.

- Flutter Android’i hem emülatörde hem fiziksel cihazda, iOS’u uygun test cihazı veya simülatörde, izser.org’u, izser-web admin panelini, izser-website tanıtım sitesini ve Spring Boot backend’i birlikte doğrula.
- Mobil ve webde aynı hesap, rol, araç, ilan, belge, şoför atama, talep toplama, ihale ve Premium abonelik verilerini karşılaştır. Pozitif, negatif, yetkilendirme, ödeme sandbox, belge ve PDF, bildirim, eşzamanlılık ve hata senaryolarını çalıştır.
- Sonuçları PASS / FAIL / BLOCKED / NOT RUN olarak raporla. Kritik hataları gider, ilgili testleri yeniden çalıştır, yayın commit ve sürümlerini listele ve migration, yedekleme ve geri dönüş planını sun.
- Testlerden önce veya test sırasında canlı sunucuya, canlı web sitelerine, App Store’a veya Google Play’e güncelleme gönderme. Production dağıtımı, mağaza yüklemesi, canlı veritabanı migration’ı ve canlı site güncellemesi için kullanıcının açıkça **“yayınlamayı onaylıyorum”** demesi gerekir.
- Geliştirme dallarına commit ve push yetkisi, main dalına merge veya production dağıtımı yetkisi vermez. Her adımı raporla ve ana aşama değişikliği için kullanıcı onayını bekle.
