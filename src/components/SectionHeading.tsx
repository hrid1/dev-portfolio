type SectionHeadingProps = {
  title: string;
  description?: string;
};

export default function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div data-scroll-motion="heading" className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-8">
      <h2 className="section-title">{title}</h2>
      {description && <p className="body-copy max-w-[360px]">{description}</p>}
    </div>
  );
}
