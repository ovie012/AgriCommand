import { mockPestIncidents } from "@/services/mockData";
import { cn } from "@/lib/utils";
import { Bug, Upload, ShieldCheck } from "lucide-react";
import { useState } from "react";

const severityColors: Record<string, string> = {
  low: "bg-success/20 text-success",
  medium: "bg-warning/20 text-warning",
  high: "bg-destructive/20 text-destructive",
};

const statusColors: Record<string, string> = {
  active: "bg-destructive/20 text-destructive",
  treated: "bg-warning/20 text-warning",
  resolved: "bg-success/20 text-success",
};

export default function PestMonitoringPage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<{ disease: string; confidence: number } | null>(null);

  const handleAnalyze = () => {
    setAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setAnalyzing(false);
      setResult({ disease: "Early Blight (Alternaria solani)", confidence: 91 });
    }, 2000);
  };

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Pest & Disease Monitoring</h1>
        <p className="text-sm text-muted-foreground">{mockPestIncidents.length} active incidents</p>
      </div>

      {/* AI Detection */}
      <div className="rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-card-foreground">
          <ShieldCheck className="h-4 w-4 text-primary" /> AI Crop Disease Detection
        </h3>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-32 flex-1 items-center justify-center rounded-md border-2 border-dashed border-border">
            <div className="text-center">
              <Upload className="mx-auto mb-1 h-6 w-6 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">Upload crop image for analysis</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <button onClick={handleAnalyze} disabled={analyzing} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
              {analyzing ? "Analyzing..." : "Analyze Image"}
            </button>
            {result && (
              <div className="rounded-md border border-border bg-muted/50 p-3">
                <p className="text-xs font-medium text-card-foreground">{result.disease}</p>
                <p className="text-xs text-muted-foreground">Confidence: {result.confidence}%</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Incidents Table */}
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Crop</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Field</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Pest/Disease</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Severity</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">AI Confidence</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-muted-foreground">Detected</th>
            </tr>
          </thead>
          <tbody>
            {mockPestIncidents.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                <td className="px-4 py-2 text-card-foreground">{p.cropName}</td>
                <td className="px-4 py-2 text-muted-foreground">{p.fieldName}</td>
                <td className="px-4 py-2 text-card-foreground">{p.pestType}</td>
                <td className="px-4 py-2">
                  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", severityColors[p.severity])}>{p.severity}</span>
                </td>
                <td className="px-4 py-2">
                  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", statusColors[p.status])}>{p.status}</span>
                </td>
                <td className="px-4 py-2 text-card-foreground">{p.aiConfidence}%</td>
                <td className="px-4 py-2 text-muted-foreground">{p.detectedDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
