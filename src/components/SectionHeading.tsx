import { Reveal } from "@/components/Reveal";
import { ui } from "@/lib/styles";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  description?: string;
  id?: string;
};

export function SectionHeading({ index, label, title, description, id }: SectionHeadingProps) {
  return (
    <Reveal className="max-w-3xl">
      <div className={`${ui.mono} flex items-center gap-3 text-ash`}>
        <span className="text-fg">{index}</span>
        <span aria-hidden>/</span>
        <span>{label}</span>
        <span aria-hidden className="ml-2 h-px w-12 bg-line-strong" />
      </div>
      <h2
        id={id}
        className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-fg sm:text-[2.75rem]"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-body">{description}</p>
      ) : null}
    </Reveal>
  );
}
