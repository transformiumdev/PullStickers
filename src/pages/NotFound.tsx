import { Link } from "react-router";

import { usePreferences } from "../hooks/usePreferences";

export default function NotFoundPage() {
  const { t } = usePreferences();

  return (
    <section className="mx-auto w-full max-w-3xl px-6 pb-20 pt-36 text-center">
      <h1 className="font-display text-3xl sm:text-4xl">{t.notFound.title}</h1>
      <p className="mt-4 text-[var(--text-sec)]">{t.notFound.text}</p>
      <Link to="/" className="mt-8 inline-flex rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
        {t.notFound.back}
      </Link>
    </section>
  );
}
