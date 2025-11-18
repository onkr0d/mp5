import type { ChangeEvent, FormEvent } from "react";
import type { FormState } from "./useUrlShortener";

type UrlShortenerFormProps = {
    form: FormState;
    loading: boolean;
    error: string | null;
    onSubmit: (event: FormEvent<HTMLFormElement>) => void;
    onUrlChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onAliasChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

const Field = ({
    label,
    help,
    children,
}: {
    label: string;
    help: string;
    children: React.ReactNode;
}) => (
    <div className="space-y-2">
        <label className="block text-sm font-medium text-zinc-800">
            {label}
        </label>
        {children}
        <p className="text-xs text-zinc-500">{help}</p>
    </div>
);

export default function UrlShortenerForm({
    form,
    loading,
    error,
    onSubmit,
    onUrlChange,
    onAliasChange,
}: UrlShortenerFormProps) {
    return (
        <form onSubmit={onSubmit} className="space-y-5">
            <Field
                label="Destination URL"
                help="Must be a valid URL starting with http:// or https://"
            >
                <input
                    id="url"
                    type="url"
                    className="w-full rounded-xl border border-zinc-300 px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/10"
                    placeholder="https://example.com/my/very/long/link"
                    value={form.url}
                    onChange={onUrlChange}
                    required
                />
            </Field>

            <Field
                label="Custom alias"
                help="3-32 characters; letters, numbers, hyphens, and underscores only."
            >
                <div className="flex rounded-xl border border-zinc-300 bg-zinc-50 text-sm shadow-sm focus-within:border-zinc-900 focus-within:ring-2 focus-within:ring-zinc-900/10">
                    <span className="flex items-center whitespace-nowrap px-3 text-zinc-500">
                        /
                    </span>
                    <input
                        id="alias"
                        type="text"
                        className="min-w-0 flex-1 bg-transparent px-1 py-2 text-zinc-900 outline-none"
                        placeholder="my-link"
                        value={form.alias}
                        onChange={onAliasChange}
                        minLength={3}
                        maxLength={32}
                        pattern="[A-Za-z0-9_-]{3,32}"
                        required
                    />
                </div>
            </Field>

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center rounded-full bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400"
            >
                {loading ? "Creating short link..." : "Create short link"}
            </button>
        </form>
    );
}
