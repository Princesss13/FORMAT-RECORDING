import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LivestockRecord } from "@shared/schema";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

interface LivestockChartProps {
  data: LivestockRecord[];
}

type MetricType = "bobotDatang" | "bobotKeluar" | "adg" | "hargaBeli" | "hargaJual" | "pakanHarian";

const metricLabels: Record<MetricType, string> = {
  bobotDatang: "Bobot Datang (kg)",
  bobotKeluar: "Bobot Keluar (kg)",
  adg: "ADG (kg/hari)",
  hargaBeli: "Harga Beli (Rp)",
  hargaJual: "Harga Jual (Rp)",
  pakanHarian: "Pakan Harian (kg)",
};

export function LivestockChart({ data }: LivestockChartProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricType>("bobotDatang");

  // Group data by date and livestock type
  const chartData = data
    .filter((item) => item.tanggalDatang)
    .reduce((acc: any[], item) => {
      const date = new Date(item.tanggalDatang!).toLocaleDateString("id-ID", { 
        day: "2-digit", 
        month: "short" 
      });
      const fullDate = item.tanggalDatang!;
      
      // Find existing entry for this date
      let dateEntry = acc.find(entry => entry.fullDate === fullDate);
      
      if (!dateEntry) {
        dateEntry = { 
          date, 
          fullDate,
          Sapi: null,
          Domba: null,
          Kambing: null,
        };
        acc.push(dateEntry);
      }
      
      // Add value for the specific livestock type
      if (item.jenisSapi === "Sapi" || item.jenisSapi === "Domba" || item.jenisSapi === "Kambing") {
        dateEntry[item.jenisSapi] = item[selectedMetric] || 0;
      }
      
      return acc;
    }, [])
    .sort((a, b) => new Date(a.fullDate).getTime() - new Date(b.fullDate).getTime());

  // Check which livestock types have data
  const hasData = {
    Sapi: chartData.some(d => d.Sapi !== null),
    Domba: chartData.some(d => d.Domba !== null),
    Kambing: chartData.some(d => d.Kambing !== null),
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle>Grafik Data Ternak</CardTitle>
            <CardDescription>Visualisasi data ternak berdasarkan waktu</CardDescription>
          </div>
          <div className="w-64">
            <Select value={selectedMetric} onValueChange={(value) => setSelectedMetric(value as MetricType)}>
              <SelectTrigger data-testid="select-metric">
                <SelectValue placeholder="Pilih metrik" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(metricLabels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {chartData.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-muted-foreground">
            Tidak ada data untuk ditampilkan
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
              <XAxis 
                dataKey="date" 
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <YAxis 
                className="text-xs"
                tick={{ fill: "hsl(var(--foreground))" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                  color: "hsl(var(--card-foreground))",
                }}
                labelStyle={{ color: "hsl(var(--foreground))" }}
              />
              <Legend 
                wrapperStyle={{ color: "hsl(var(--foreground))" }}
              />
              {hasData.Sapi && (
                <Line
                  type="monotone"
                  dataKey="Sapi"
                  name="Sapi"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", r: 4 }}
                  activeDot={{ r: 6 }}
                  connectNulls
                />
              )}
              {hasData.Domba && (
                <Line
                  type="monotone"
                  dataKey="Domba"
                  name="Domba"
                  stroke="hsl(var(--accent))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--accent))", r: 4 }}
                  activeDot={{ r: 6 }}
                  connectNulls
                />
              )}
              {hasData.Kambing && (
                <Line
                  type="monotone"
                  dataKey="Kambing"
                  name="Kambing"
                  stroke="hsl(var(--chart-3))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-3))", r: 4 }}
                  activeDot={{ r: 6 }}
                  connectNulls
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
