import { useState } from "react";
import { jsPDF } from "jspdf";
import HomeSection from "./components/HomeSection";

export default function JsonToPdf() {
  const [rawJson, setRawJson] = useState("");
  const [loading, setLoading] = useState(false);
  const [formatted, setFormatted] = useState(false);

  const handleFormat = async () => {
    try {
      setLoading(true);
      setFormatted(false);

      await new Promise((resolve) => setTimeout(resolve, 1500)); 

      const parsed = JSON.parse(rawJson);
      setRawJson(JSON.stringify(parsed, null, 2));
      setFormatted(true);
    } catch (error) {
      alert("Invalid JSON. Please check your input." + error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      const parsed = JSON.parse(rawJson);
      const pretty = JSON.stringify(parsed, null, 2);
      const doc = new jsPDF();

      const lines = pretty.split("\n");
      let y = 10;

      lines.forEach((line) => {
        doc.text(line, 10, y);
        y += 7;
        if (y > 280) {
          doc.addPage();
          y = 10;
        }
      });

      doc.save("formatted-json.pdf");
    } catch (error) {
      alert("Invalid JSON. Please check your input." + error);
    }
  };

  return (
    <div className="h-screen max-sm:flex-col flex gap-3 relative">
      <div className="sm:w-1/5 w-full">
        <HomeSection />
      </div>
      <div className="flex-1 relative flex flex-col w-full sm:p-4 p-1 max-sm:mt-20">
        {loading && (
          <div className="absolute top-0 left-0 h-full w-full bg-white/30 backdrop-blur-3xl flex items-center justify-center">
            <div className="animate-spin border border-l-red-400 rounded-full h-5 w-5"></div>
          </div>
        )}
        <h2 className="text-xl font-semibold mb-4">Enter JSON Data</h2>
        <br className="w-full h-1 bg-zinc-600" />

        <textarea
          rows={15}
          cols={60}
          className="w-full h-full p-3 resize-none focus:outline-zinc-800 focus:ring focus:ring-zinc-400 outline-zinc-400 rounded-lg text-black"
          value={rawJson}
          onChange={(e) => setRawJson(e.target.value)}
          placeholder="Paste your JSON here (even if messy)..."
        />

        {!formatted ? (
          <button
            onClick={handleFormat}
            disabled={loading}
            className="absolute bottom-5 right-5 bg-orange-400 text-white px-4 py-2 rounded shadow hover:bg-orange-500 transition disabled:opacity-50"
          >
            {loading ? "Formatting..." : "Format"}
          </button>
        ) : (
          <button
            onClick={handleDownload}
            className="absolute bottom-5 right-5 bg-green-500 text-white px-4 py-2 rounded shadow hover:bg-green-600 transition"
          >
            Download
          </button>
        )}
      </div>
    </div>
  );
}
