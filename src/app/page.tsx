import { Hero } from "@/components/home/Hero";
import { CollectionReel } from "@/components/home/CollectionReel";
import { fetchCollections } from "@/lib/notion/queries";

export const revalidate = 3600;

export default async function HomePage() {
  const collections = await fetchCollections();

  return (
    <>
      <Hero />
      <CollectionReel collections={collections} />
    </>
  );
}
