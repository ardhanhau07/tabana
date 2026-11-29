export function PlaceholderContent({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <div className="mx-auto w-full max-w-[1200px] p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-bold tracking-tight text-gray-900">
        {title}
      </h1>
      {description ? (
        <p className="mt-1 text-[13px] text-gray-500">{description}</p>
      ) : null}
      <div className="mt-6 flex min-h-[320px] items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white">
        <p className="text-sm text-gray-500">
          Halaman ini akan segera tersedia.
        </p>
      </div>
    </div>
  );
}
