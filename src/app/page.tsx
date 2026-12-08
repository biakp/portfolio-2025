import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Portfolio } from "@/components/portfolio/Portfolio";
import { documentTitle, LANG_COOKIE, type Lang } from "@/content/site";

export async function generateMetadata(): Promise<Metadata> {
  const jar = await cookies();
  const lang: Lang = jar.get(LANG_COOKIE)?.value === "pt" ? "pt" : "en";
  return { title: documentTitle[lang] };
}

export default function Home() {
  return <Portfolio />;
}
