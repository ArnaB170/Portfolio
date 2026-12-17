import { ArnabAiApp } from "@/components/ai/ArnabAiApp";
import { site, socials } from "@/data/portfolio";
import { getGitHubRepos } from "@/lib/github";
import { isRealLink } from "@/lib/utils";

export const revalidate = 3600;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "BRAC University" },
  sameAs: socials.map((s) => s.href).filter(isRealLink),
};

export default async function Home() {
  const repos = await getGitHubRepos();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <ArnabAiApp initialRepos={repos} />
    </>
  );
}
