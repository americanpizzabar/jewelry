import { setRequestLocale } from "next-intl/server";
import Opening from "@/components/Opening";
import Hero from "@/components/Hero";
import StorytellingScroll from "@/components/StorytellingScroll";
import CollectionSection from "@/components/CollectionSection";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Opening />
      <Hero />
      <StorytellingScroll />
      <CollectionSection />
    </>
  );
}
