type UrlShortenerResultProps = {
    shortUrl: string | null;
    copied: boolean;
    onCopy: () => void | Promise<void>;
};

export default function UrlShortenerResult({
    shortUrl,
    copied,
    onCopy,
}: UrlShortenerResultProps) {
    if (!shortUrl) {
        return null;
    }

    return (
        <div className="mt-6 space-y-2 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-emerald-800">
                Your shortened URL
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                    href={shortUrl}
                    className="flex-1 break-all font-mono text-xs text-emerald-900 underline-offset-2 hover:underline"
                    target="_blank"
                    rel="noreferrer"
                >
                    {shortUrl}
                </a>
                <div className="flex gap-2 sm:justify-end">
                    <button
                        type="button"
                        onClick={onCopy}
                        className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-800"
                    >
                        {copied ? "Copied!" : "Copy"}
                    </button>
                    <a
                        href={shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center rounded-full border border-emerald-700 px-4 py-1.5 text-xs font-medium text-emerald-800 transition hover:bg-emerald-700 hover:text-white"
                    >
                        Visit
                    </a>
                </div>
            </div>
        </div>
    );
}
