import { notFound } from "next/navigation";
import { Contact } from "@/components/site/contact";
import { Header } from "@/components/site/header";
import {
  Beliefs,
  Clients,
  Footer,
  Hero,
  Process,
  Services,
  Team,
  Work,
} from "@/components/site/sections";
import { getDictionary, hasLocale } from "./dictionaries";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);

  return (
    <>
      <Header t={t.nav} lang={lang} />
      <main>
        <Hero t={t.hero} />
        <Clients t={t.clients} />
        <Services t={t.services} />
        <Work t={t.work} />
        <Process t={t.process} />
        <Beliefs t={t.beliefs} />
        <Team t={t.team} />
        <Contact t={t.contact} />
      </main>
      <Footer t={t.footer} />
    </>
  );
}
