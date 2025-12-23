export const sampleData = Array.from({ length: 30 }).map((_, i) => ({
    user_role: i % 2 === 0 ? "Finance Analyst" : "IT Admin",
    action: i % 3 === 0 ? "privilege_escalation" : "data_export",
    access_time: i % 4 === 0 ? "odd_hours" : "business_hours",
    location_change: i % 5 === 0,
}));
