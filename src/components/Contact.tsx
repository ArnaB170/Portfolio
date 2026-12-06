import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SocialIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";
import { contact, site, socials } from "@/data/portfolio";
import { ui } from "@/lib/styles";
import { isRealLink } from "@/lib/utils";

export function Contact() {
  const links = socials.filter((s) => isRealLink(s.href));

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-line py-24 sm:py-32">
      <div className={ui.container}>
        <Reveal className="max-w-4xl">
          <div className={`${ui.mono} flex items-center gap-3 text-ash`}>
            <span className="text-fg">05</span>
            <span aria-hidden>/</span>
            <span>Get in touch</span>
            <span aria-hidden className="ml-2 h-px w-12 bg-line-strong" />
          </div>
          <h2
            id="contact-title"
            className="mt-5 font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[1] font-semibold tracking-[-0.04em] text-fg"
          >
            {contact.headline}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg">{contact.sub}</p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="flex flex-col gap-6 lg:col-span-6">
            <CopyEmailButton variant="large" />
            <a href={`mailto:${site.email}`} className={`${ui.link} -mt-2 inline-flex w-fit items-center gap-1 text-sm`}>
              Or open in your mail app
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>

            <ul className="mt-2 divide-y divide-line border-y border-line">
              {links.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 text-fg"
                  >
                    <span className="flex items-center gap-3">
                      <SocialIcon icon={s.icon} className="size-4 text-body transition-colors group-hover:text-fg" />
                      <span className="font-display text-lg">{s.label}</span>
                      {s.handle && <span className="font-mono text-[11px] text-ash">@{s.handle}</span>}
                    </span>
                    <ArrowUpRight
                      className="size-4 text-ash transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
