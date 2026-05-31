import Link from "next/link";

type PageItem = { href: string; label: string };

export default function Pagination({
  pages,
  currentIndex,
}: {
  pages: PageItem[];
  currentIndex: number;
}) {
  const prev = currentIndex > 0 ? pages[currentIndex - 1] : null;
  const next = currentIndex < pages.length - 1 ? pages[currentIndex + 1] : null;

  return (
    <div className="mt-8 flex justify-center gap-4">
      {prev ? (
        <Link
          href={prev.href}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md"
        >
          ← {prev.label}
        </Link>
      ) : (
        <div className="px-4 py-2 opacity-40 bg-gray-800 text-white rounded-md">←</div>
      )}

      {next ? (
        <Link
          href={next.href}
          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md"
        >
          {next.label} →
        </Link>
      ) : (
        <div className="px-4 py-2 opacity-40 bg-gray-800 text-white rounded-md">→</div>
      )}
    </div>
  );
}
