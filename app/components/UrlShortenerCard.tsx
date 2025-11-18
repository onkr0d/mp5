"use client";

import UrlShortenerForm from "./UrlShortenerForm";
import UrlShortenerHeader from "./UrlShortenerHeader";
import UrlShortenerResult from "./UrlShortenerResult";
import { useUrlShortener } from "./useUrlShortener";

export default function UrlShortenerCard() {
    const {
        form,
        loading,
        error,
        shortUrl,
        copied,
        handleUrlChange,
        handleAliasChange,
        handleSubmit,
        handleCopy,
    } = useUrlShortener();

    return (
        <div className="w-full max-w-xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <UrlShortenerHeader />
            <UrlShortenerForm
                {...{
                    form,
                    loading,
                    error,
                    onSubmit: handleSubmit,
                    onUrlChange: handleUrlChange,
                    onAliasChange: handleAliasChange,
                }}
            />
            <UrlShortenerResult
                shortUrl={shortUrl}
                copied={copied}
                onCopy={handleCopy}
            />
            <p className="mt-6 text-center text-xs text-zinc-500">
                Paste and share your shortened URL anywhere. Visiting{" "}
                <span className="font-mono font-semibold text-zinc-700">
                    /your-alias
                </span>{" "}
                will automatically redirect to the destination.
            </p>
        </div>
    );
}
