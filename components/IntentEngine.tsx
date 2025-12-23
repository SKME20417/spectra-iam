import { scoreIntent } from "../utils/intentModel";

export default function IntentEngine({ records }: { records: any[] }) {
    if (records.length === 0) return null;

    const analyzed = records.map((r) => ({
        ...r,
        risk: scoreIntent(r),
    }));

    return (
        <div className="bg-white p-4 rounded shadow-sm border border-slate-200 hover:shadow-md transition">

            <h2 className="font-semibold mb-3">
                AI Intent Detection Engine
            </h2>

            <p className="text-sm mb-2 text-gray-600">
                Showing top 10 of {records.length} records
            </p>

            <table className="w-full text-sm table-fixed border border-slate-200 rounded overflow-hidden">

                <thead>
                    <tr className="border-b bg-slate-50">

                        <th className="text-left py-2 w-1/3">User</th>
                        <th className="text-left py-2 w-1/3">Action</th>
                        <th className="text-right py-2 w-1/3">Risk Score</th>
                    </tr>
                </thead>
                <tbody>
                    {analyzed.slice(0, 10).map((r, i) => (
                        <tr key={i} className="border-b">
                            <td className="py-2">{r.user_role}</td>
                            <td className="py-2">{r.action}</td>
                            <td
                                className={`py-2 text-right font-medium ${r.risk > 70 ? "text-red-600" : "text-green-600"
                                    }`}
                            >
                                {r.risk}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <p className="text-xs text-gray-500 mt-2">
                Predictive intent modeling using behavioral anomaly scoring (synthetic AI).
            </p>
        </div>
    );
}
