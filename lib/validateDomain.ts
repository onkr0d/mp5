// insane hack, thanks google
// except stuff like "http://d.zezezeee" still goes through.... wtf man
// could probably use https://en.wikipedia.org/wiki/List_of_Internet_top-level_domains to make an exhaustive list
// nvm we just use server side request
export function isValidHttpUrlWithDomain(value: string): boolean {
    try {
        const url = new URL(value);

        if (url.protocol !== "http:" && url.protocol !== "https:") {
            return false;
        }

        const host = url.hostname;

        // basic domain validation (no IPs/localhost); allows subdomains
        const domainRegex =
            /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;

        return domainRegex.test(host);
    } catch {
        return false;
    }
}

export function normalizeHttpUrlWithDomain(value: string): string | null {
    try {
        const url = new URL(value);

        if (url.protocol !== "http:" && url.protocol !== "https:") {
            return null;
        }

        const host = url.hostname;

        const domainRegex =
            /^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/i;

        if (!domainRegex.test(host)) {
            return null;
        }

        return url.toString();
    } catch {
        return null;
    }
}
