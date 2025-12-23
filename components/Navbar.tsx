export default function Navbar() {
  return (
    <div className="bg-[#003A8F] text-white px-6 py-3 flex items-center shadow-md">
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/EXL_Service_logo.png/1200px-EXL_Service_logo.png?20220309211637"
        alt="EXL Service"
        className="h-8 mr-4 bg-white p-1 rounded"
      />

      <div className="flex flex-col">
        <span className="font-semibold text-lg leading-tight">
          Spectra IAM
        </span>
        <span className="text-xs opacity-80">
          Intelligent Identity & Access Governance
        </span>
      </div>
    </div>
  );
}
