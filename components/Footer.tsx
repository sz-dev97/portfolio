import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-slate/10 bg-ink/95 text-slate-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="font-medium text-paper-text">Saad Zaib</p>
          <p className="text-sm text-slate">Senior Laravel Developer & Full-Stack Web Engineer</p>
        </div>

        <div className="flex flex-col gap-3 text-sm sm:flex-row sm:items-center sm:gap-6">
          <Link href="mailto:saadzaib1123@gmail.com" className="transition hover:text-signal">
            saadzaib1123@gmail.com
          </Link>
          <Link href="https://github.com/saad-23" target="_blank" rel="noreferrer" className="transition hover:text-signal">
            GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
