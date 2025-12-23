"use client";

import { useState } from "react";
import DataUploader from "./DataUploader";
import IntentEngine from "./IntentEngine";
import PolicyEngine from "./PolicyEngine";
import AuditLog from "./AuditLog";

export default function Dashboard() {
    const [records, setRecords] = useState<any[]>([]);

    return (
        <div className="space-y-6">
            <DataUploader setRecords={setRecords} />
            <IntentEngine records={records} />
            <PolicyEngine />
            <AuditLog />
        </div>
    );
}
