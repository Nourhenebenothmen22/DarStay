import { Hero } from "@/components/sections/hero";
import { Collection } from "@/components/sections/collection";
import { Destinations } from "@/components/sections/destinations";
import { WhyDarStay } from "@/components/sections/why-darstay";
import { HowItWorks } from "@/components/sections/how-it-works";
import { HostInvitation } from "@/components/sections/host-invitation";
import { Faq } from "@/components/sections/faq";
import { buildWebsiteJsonLd } from "@/lib/structured-data";

export default function Home() {
  const jsonLd = buildWebsiteJsonLd();

  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}

      <Hero />
      <Collection />
      <Destinations />
      <WhyDarStay />
      <HowItWorks />
      <HostInvitation />
      <Faq />
    </>
  );
}
