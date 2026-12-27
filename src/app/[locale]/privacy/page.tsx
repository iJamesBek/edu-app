import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo";
import { localePath } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Reveal } from "@/motion/Reveal";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale, namespace: "Privacy" });
  return pageMetadata({ locale, path: "/privacy", title: t("metaTitle"), description: t("metaDescription") });
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);

  const [t, tb] = await Promise.all([
    getTranslations({ locale, namespace: "Privacy" }),
    getTranslations({ locale, namespace: "Breadcrumbs" }),
  ]);
  const sections = t.raw("sections") as { h: string; p: string[] }[];

  const jsonLd = breadcrumbJsonLd([
    { name: tb("home"), path: localePath(locale, "/") },
    { name: t("title"), path: localePath(locale, "/privacy") },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <Header />
      <main id="main" className="pb-24">
        <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
          <Breadcrumbs items={[{ label: tb("home"), href: "/" }, { label: t("title") }]} />
          <Reveal className="mt-8">
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{t("title")}</h1>
            <p className="mt-3 text-sm text-chalk/55">{t("updated")}</p>
            <p className="mt-6 text-lg leading-relaxed text-chalk/75">{t("intro")}</p>
          </Reveal>
          <div className="mt-10 space-y-8">
            {sections.map((s, i) => (
              <section key={i}>
                <h2 className="font-display text-xl font-bold">{s.h}</h2>
                {s.p.map((para, j) => (
                  <p key={j} className="mt-3 leading-relaxed text-chalk/75">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
