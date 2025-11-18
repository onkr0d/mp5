import { NextResponse } from "next/server";
import { getDb, UrlDocument } from "@/lib/mongodb";
import { normalizeHttpUrlWithDomain } from "@/lib/validateDomain";

async function isDomainReachable(urlString: string): Promise<boolean | Error> {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);

        const response = await fetch(urlString, {
            method: "GET",
            redirect: "follow",
            cache: "no-store",
            signal: controller.signal, // very cool thank you stackoverflow https://stackoverflow.com/questions/59667981/halt-execution-of-network-request-if-it-takes-too-long
        });

        clearTimeout(timeoutId);
        return response.ok;
    } catch (error: any) {
        console.error("Error checking domain reachability:", error);
        return error;
    }
}

const errorResponse = (error: string, status = 400) =>
    NextResponse.json({ error }, { status });

const validateInput = (alias?: string, url?: string) => {
    if (!alias?.trim() || !url?.trim()) {
        return "Alias and URL are required.";
    }

    if (!/^[a-zA-Z0-9_-]{3,32}$/.test(alias)) {
        return "Alias must be 3-32 characters and can only contain letters, numbers, hyphens, and underscores.";
    }

    const normalizedUrl = normalizeHttpUrlWithDomain(url);

    if (!normalizedUrl) {
        return "Please provide a valid http or https URL with a valid domain.";
    }

    return { alias: alias.trim(), url: normalizedUrl };
};

export async function POST(request: Request) {
    try {
        const { alias: rawAlias, url: rawUrl } = (await request.json()) as {
            alias?: string;
            url?: string;
        };
        const validation = validateInput(rawAlias, rawUrl);

        if (typeof validation === "string") {
            return errorResponse(validation);
        }

        const { alias, url } = validation;

        // server-side reachability check
        // i had a domain cache but then i found out that it was per-process one so it wouldn't actually work
        // a more comprehensive solution would probably also use mongo or something
        const reachability = await isDomainReachable(url);
        if (reachability instanceof Error) {
            return errorResponse(reachability.message);
        }

        const db = await getDb();
        const collection = db.collection<UrlDocument>("urls");

        if (await collection.findOne({ alias })) {
            return errorResponse(
                "That alias is already taken. Please choose another.",
                409,
            );
        }

        await collection.insertOne({
            alias,
            target: url,
            createdAt: new Date(),
        });
        return NextResponse.json({ alias }, { status: 201 });
    } catch (error) {
        console.error("Error creating short URL:", error);
        return errorResponse(
            "An unexpected error occurred. Please try again.",
            500,
        );
    }
}
