"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { downloadResumePdf } from "@/lib/downloadResumePdf";

export function PrintButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onDownload = () => {
    setLoading(true);
    setError("");
    try {
      // Built with jsPDF text — no browser print headers/footers
      downloadResumePdf();
    } catch (err) {
      console.error(err);
      setError("Could not create PDF. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:items-end">
      <Button
        type="button"
        onClick={onDownload}
        disabled={loading}
        className="w-full sm:w-auto"
      >
        <Download size={16} />
        {loading ? "Preparing PDF…" : "Download CV"}
      </Button>
      {error ? <p className="text-xs text-red-500">{error}</p> : null}
    </div>
  );
}
