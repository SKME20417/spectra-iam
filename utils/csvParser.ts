export function parseCSV(text: string): any[] {
    const lines = text.trim().split("\n");
    const headers = lines[0].split(",").map(h => h.trim());

    const requiredHeaders = [
        "user_role",
        "action",
        "access_time",
        "location_change",
    ];

    for (const h of requiredHeaders) {
        if (!headers.includes(h)) {
            throw new Error(`Missing required column: ${h}`);
        }
    }

    return lines.slice(1).map(line => {
        const values = line.split(",");
        const record: any = {};
        headers.forEach((h, i) => {
            record[h] =
                h === "location_change"
                    ? values[i]?.trim() === "true"
                    : values[i]?.trim();
        });
        return record;
    });
}
