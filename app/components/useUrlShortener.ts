"use client";

import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { isValidHttpUrlWithDomain } from "@/lib/validateDomain";

export type FormState = { url: string; alias: string };

export function useUrlShortener() {
    const [form, setForm] = useState<FormState>({ url: "", alias: "" });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [shortUrl, setShortUrl] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);

    const resetResult = () => {
        setError(null);
        setShortUrl(null);
        setCopied(false);
    };

    const updateField = (field: keyof FormState, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
        resetResult();
    };

    const handleUrlChange = (event: ChangeEvent<HTMLInputElement>) =>
        updateField("url", event.target.value);

    const handleAliasChange = (event: ChangeEvent<HTMLInputElement>) =>
        updateField("alias", event.target.value);

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        resetResult();

        if (!form.url || !form.alias) {
            setError("Please fill out both the URL and alias.");
            return;
        }

        if (!isValidHttpUrlWithDomain(form.url)) {
            setError(
                "Please enter a valid URL with http:// or https:// and a valid domain.",
            );
            return;
        }

        setLoading(true);
        try {
            const response = await fetch("/api/shorten", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = (await response.json()) as {
                alias?: string;
                error?: string;
            };

            if (!response.ok || !data.alias) {
                setError(
                    data.error ?? "Something went wrong. Please try again.",
                );
                return;
            }

            const origin =
                typeof window !== "undefined" ? window.location.origin : "";
            setShortUrl(`${origin}/${data.alias}`);
        } catch {
            setError("Unable to reach the server. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleCopy = async () => {
        if (!shortUrl || typeof navigator === "undefined") return;
        try {
            await navigator.clipboard.writeText(shortUrl);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // do nothing
        }
    };

    return {
        form,
        loading,
        error,
        shortUrl,
        copied,
        handleUrlChange,
        handleAliasChange,
        handleSubmit,
        handleCopy,
    };
}
