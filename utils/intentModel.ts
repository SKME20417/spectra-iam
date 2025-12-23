export function scoreIntent(record: any): number {
    let score = 30;

    if (record.access_time === "odd_hours") score += 20;
    if (record.action === "privilege_escalation") score += 30;
    if (record.location_change) score += 20;

    return Math.min(score, 100);
}
