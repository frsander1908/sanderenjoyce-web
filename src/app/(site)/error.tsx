"use client";

/** Shown when a page can't be made, for example when the API is down. */
export default function SiteError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <div className="p-4 md:p-0">
      <p className="mb-4 text-[red]">Er ging iets fout!</p>
      <button type="button" onClick={() => retry()} className="cursor-pointer underline">
        Opnieuw proberen
      </button>
    </div>
  );
}
