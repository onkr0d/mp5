import { redirect } from "next/navigation";
import Link from "next/link";
import { getDb, UrlDocument } from "@/lib/mongodb";

type PageProps = {
    params: Promise<{
        alias: string;
    }>;
};

export default async function AliasRedirectPage(props: PageProps) {
    const params = await props.params;
    const db = await getDb();
    const collection = db.collection<UrlDocument>("urls");

    const doc = await collection.findOne({ alias: params.alias });

    if (!doc) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
                <div className="max-w-md rounded-xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
                    <h1 className="mb-3 text-2xl font-semibold text-zinc-900">
                        Short link not found
                    </h1>
                    <p className="mb-6 text-sm text-zinc-600">
                        {/* // wtf lint gets mad at ' */}
                        We couldn&apos;t find a URL for the alias{" "}
                        <span className="font-mono font-semibold text-zinc-900">
                            {params.alias}
                        </span>
                        .
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white hover:bg-zinc-800"
                    >
                        Go back to URL shortener
                    </Link>
                </div>
            </main>
        );
    }

    redirect(doc.target);
}
