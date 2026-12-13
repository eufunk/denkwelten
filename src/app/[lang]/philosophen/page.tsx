import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { PhilosopherGrid } from "@/components/philosophers/philosopher-grid";
import { Container } from "@/components/ui/container";
import { getPhilosophers } from "@/data/philosophers";
import { getDictionary, getLocale } from "@/i18n/server";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { philosophersPage: t } = await getDictionary(locale);
  return createPageMetadata({ locale, title: t.title, description: t.description, path: "/philosophen" });
}

export default async function PhilosophersPage() {
  const locale = await getLocale();
  const { philosophersPage: t } = await getDictionary(locale);
  const philosophers = await getPhilosophers(locale);

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={t.title}
        lead={<p>{t.lead}</p>}
      />
      <Container className="pb-12">
        <PhilosopherGrid philosophers={philosophers} />
      </Container>
    </>
  );
}
