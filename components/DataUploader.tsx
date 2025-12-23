"use client";

import { sampleData } from "../utils/sampleData";
import { parseCSV } from "../utils/csvParser";

export default function DataUploader({
  setRecords,
}: {
  setRecords: (data: any[]) => void;
}) {
  const handleSampleLoad = () => {
    setRecords(sampleData);
    alert("Data has been loaded successfully");
  };

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = parseCSV(text);
      setRecords(parsed);
      alert(`File uploaded successfully (${parsed.length} records)`);
    } catch (err: any) {
      alert(`Upload failed: ${err.message}`);
    }
  };

  return (
    <div className="bg-white p-4 rounded shadow-sm border border-slate-200 hover:shadow-md transition">
      <h2 className="font-semibold mb-2">
        Synthetic IAM Activity Data
      </h2>

      {/* ORDER UPDATED AS REQUESTED */}
      <div className="flex flex-wrap gap-4 mb-3 items-center">
        {/* 1️⃣ Load Sample Data */}
        <button
          onClick={handleSampleLoad}
          className="px-3 py-1 bg-blue-600 text-white rounded"
        >
          Load Sample Data
        </button>

        {/* 2️⃣ Upload CSV */}
        <label className="px-3 py-1 border rounded cursor-pointer bg-slate-100">
          Upload CSV
          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={handleFileUpload}
          />
        </label>

        {/* 3️⃣ Download Template */}
        <a
          href="/spectra_template.csv"
          download
          className="text-blue-600 underline"
        >
          Download CSV Template
        </a>
      </div>

      <p className="text-xs text-gray-500">
        Supported format: user_role, action, access_time, location_change
      </p>
    </div>
  );
}
