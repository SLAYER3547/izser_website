import type { Metadata } from "next";
import Link from "next/link";

import { siteContact } from "@/lib/site-contact";

export const metadata: Metadata = {
  title: "Hesap Silme",
  description:
    "izser mobil uygulaması hesabını ve hesabınla ilişkili kişisel verileri silme talebi oluşturma yöntemleri.",
  alternates: {
    canonical: "/hesap-silme/",
  },
};

const deletionEmailHref =
  `${siteContact.email.href}?subject=${encodeURIComponent(
    "izser Hesap Silme Talebi",
  )}&body=${encodeURIComponent(
    "Merhaba izser Destek,\n\nizser hesabımın ve hesabımla ilişkili kişisel verilerin silinmesini talep ediyorum.\n\nHesabımda kayıtlı e-posta adresi: \nHesabımda kayıtlı telefon numarası: \n\nKimlik doğrulaması için tarafıma dönüş yapılmasını rica ederim.",
  )}`;

export default function AccountDeletionPage() {
  return (
    <div className="min-h-screen bg-[#070707] text-white">
      <section className="border-b border-[#202020] bg-[#050505]">
        <div className="site-container py-12 sm:py-16">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[11px] font-bold text-[#85898e] transition-colors hover:text-white"
          >
            <span aria-hidden="true">
              ←
            </span>

            Ana Sayfa
          </Link>

          <div className="mt-9 max-w-[860px]">
            <p className="text-[9px] font-black tracking-[0.16em] text-[#707479] uppercase">
              HESAP VE VERİ YÖNETİMİ
            </p>

            <h1 className="mt-4 text-[34px] leading-[1.05] font-black tracking-[-0.045em] text-white sm:text-[48px]">
              izser hesabını silme
            </h1>

            <p className="mt-5 max-w-[760px] text-[12px] leading-6 font-medium text-[#9a9ea3] sm:text-[13px]">
              Bu sayfa, izser mobil uygulamasında oluşturduğun hesabın ve
              hesabınla ilişkili kişisel verilerin silinmesini talep edebilmen
              için hazırlanmıştır. Uygulamaya erişimin olmasa bile buradan
              silme talebi başlatabilirsin.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
            <div className="space-y-6">
              <article className="rounded-[26px] border border-[#292929] bg-[#0d0d0d] p-5 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#343434] bg-[#151515] text-[20px]">
                    1
                  </div>

                  <div>
                    <h2 className="text-[18px] font-black tracking-[-0.025em] text-white">
                      Uygulama içinden silme
                    </h2>

                    <p className="mt-3 text-[12px] leading-7 font-medium text-[#b1b4b8]">
                      izser mobil uygulamasında Profil → Oturum → Hesabımı Sil
                      yolunu izle. Mevcut şifreni gir, ekrandaki doğrulama
                      ifadesini yaz ve kalıcı silme işlemini onayla.
                    </p>
                  </div>
                </div>
              </article>

              <article className="rounded-[26px] border border-[#292929] bg-[#0d0d0d] p-5 sm:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#343434] bg-[#151515] text-[20px]">
                    2
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="text-[18px] font-black tracking-[-0.025em] text-white">
                      Uygulamaya erişemiyorsan
                    </h2>

                    <p className="mt-3 text-[12px] leading-7 font-medium text-[#b1b4b8]">
                      Hesabına erişemiyorsan silme talebini destek ekibimize
                      e-posta ile gönderebilirsin. Talepte hesabında kayıtlı
                      e-posta adresini ve telefon numaranı belirt. Güvenlik
                      amacıyla hesabın sana ait olduğunu doğrulamak için ek
                      bilgi isteyebiliriz.
                    </p>

                    <a
                      href={deletionEmailHref}
                      className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-5 py-3 text-[11px] font-black !text-black transition-opacity hover:opacity-85"
                    >
                      Hesap Silme Talebi Gönder
                    </a>

                    <p className="mt-3 break-all text-[10px] font-semibold text-[#777b80]">
                      {siteContact.email.display}
                    </p>
                  </div>
                </div>
              </article>

              <article className="rounded-[26px] border border-[#292929] bg-[#0d0d0d] p-5 sm:p-8">
                <h2 className="text-[18px] font-black tracking-[-0.025em] text-white">
                  Hesap silindiğinde neler silinir?
                </h2>

                <div className="mt-5 space-y-3">
                  <DeletionItem>
                    Ad, soyad, e-posta, telefon ve hesap konumu gibi kişisel
                    profil bilgileri.
                  </DeletionItem>

                  <DeletionItem>
                    Kullanıcı belgeleri ve hesabınla ilişkili yüklenmiş kişisel
                    dosyalar.
                  </DeletionItem>

                  <DeletionItem>
                    Hesabına ait ilanlar, başvurular, belge talepleri,
                    konuşmalar ve mesaj kayıtları.
                  </DeletionItem>

                  <DeletionItem>
                    Sana ait araç kayıtları, araç görselleri ve araç belgeleri.
                  </DeletionItem>

                  <DeletionItem>
                    Bildirim kayıtları, cihaz bildirim tokenları ve hesabına
                    bağlı uygulama verileri.
                  </DeletionItem>

                  <DeletionItem>
                    Hesabınla ilişkili korsan taşımacılık bildirimleri ve
                    yüklenen bildirim görselleri.
                  </DeletionItem>
                </div>
              </article>

              <article className="rounded-[26px] border border-[#292929] bg-[#0d0d0d] p-5 sm:p-8">
                <h2 className="text-[18px] font-black tracking-[-0.025em] text-white">
                  Saklanması gereken sınırlı kayıtlar
                </h2>

                <p className="mt-4 text-[12px] leading-7 font-medium text-[#b1b4b8]">
                  Yasal yükümlülükler, bilgi güvenliği, dolandırıcılığın
                  önlenmesi veya denetim amacıyla tutulması zorunlu sınırlı
                  teknik kayıtlar varsa bu kayıtlar mümkün olduğu ölçüde
                  kişisel bilgilerden arındırılarak saklanabilir. Silinen
                  hesap yeniden giriş yapmak için kullanılamaz.
                </p>

                <p className="mt-4 text-[12px] leading-7 font-medium text-[#b1b4b8]">
                  Ayrıntılı bilgi için{" "}
                  <Link
                    href="/gizlilik"
                    className="font-black text-white underline underline-offset-4"
                  >
                    Gizlilik Politikası
                  </Link>{" "}
                  ve{" "}
                  <Link
                    href="/kvkk"
                    className="font-black text-white underline underline-offset-4"
                  >
                    KVKK Aydınlatma Metni
                  </Link>{" "}
                  sayfalarını inceleyebilirsin.
                </p>
              </article>
            </div>

            <aside className="lg:sticky lg:top-[110px] lg:self-start">
              <div className="rounded-[22px] border border-[#292929] bg-[#0d0d0d] p-5">
                <p className="text-[9px] font-black tracking-[0.14em] text-[#666a6f] uppercase">
                  izser
                </p>

                <h2 className="mt-4 text-[17px] font-black tracking-[-0.02em] text-white">
                  Hesap silme desteği
                </h2>

                <p className="mt-4 text-[11px] leading-6 font-medium text-[#8d9196]">
                  Silme talebinle ilgili yardıma ihtiyacın varsa izser destek
                  ekibiyle iletişime geçebilirsin.
                </p>

                <a
                  href={deletionEmailHref}
                  className="mt-5 block break-all text-[11px] font-black text-white transition-colors hover:text-[#c7c9cc]"
                >
                  {siteContact.email.display}
                </a>

                <a
                  href={siteContact.phone.href}
                  className="mt-3 block text-[11px] font-black text-white transition-colors hover:text-[#c7c9cc]"
                >
                  {siteContact.phone.display}
                </a>
              </div>

              <div className="mt-4 rounded-[22px] border border-[#292929] bg-[#0d0d0d] p-5">
                <p className="text-[9px] font-black tracking-[0.14em] text-[#666a6f] uppercase">
                  Önemli
                </p>

                <p className="mt-4 text-[10.5px] leading-5 font-medium text-[#83878c]">
                  Hesap silme işlemi kalıcıdır. Silme tamamlandıktan sonra eski
                  hesabınla tekrar giriş yapılamaz. Aynı e-posta veya telefon
                  numarasıyla daha sonra yeni bir hesap oluşturman gerekebilir.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

function DeletionItem({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#a0a4a8]" />

      <p className="text-[12px] leading-7 font-medium text-[#b1b4b8]">
        {children}
      </p>
    </div>
  );
}