type ExecutiveCardProps = {
  name: string;
  role: string;
  summary: string;
  photo?: string;
};

function initials(name: string): string {
  const parts = name.split(" ");
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

export default function ExecutiveCard({ name, role, summary, photo }: ExecutiveCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border bg-card">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-secondary">
        {photo ? (
          <img src={photo} alt={`Portrait of ${name}`} className="h-full w-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-105"
          />
        ) : (
          <>
            <div
              aria-hidden
              className="absolute inset-0 bg-[radial-gradient(circle,var(--border)_1.5px,transparent_1.5px)] bg-[size:18px_18px]"
            />
            <span
              aria-hidden
              className="relative flex size-28 items-center justify-center rounded-full bg-foreground font-serif text-3xl font-black tracking-wide text-background"
            >
              {initials(name)}
            </span>
          </>
        )}
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-primary" />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h2 className="text-xl font-extrabold tracking-tight">{name}</h2>
        <p className="font-[Manrope] text-sm font-bold text-primary">{role}</p>
        <p className="text-[15px] leading-relaxed text-muted-foreground">{summary}</p>
      </div>
    </article>
  );
}
