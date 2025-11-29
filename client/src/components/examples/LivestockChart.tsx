import { LivestockChart } from "../LivestockChart";
import { LivestockRecord } from "@shared/schema";

//todo: remove mock functionality
const mockData: LivestockRecord[] = [
  {
    id: "1",
    jenisSapi: "Sapi",
    jenisKelamin: "Jantan",
    tanggalDatang: "2024-01-15",
    tanggalKeluar: "2024-03-15",
    hargaBeli: 15000000,
    hargaJual: 18000000,
    bobotDatang: 250,
    bobotKeluar: 320,
    pakanHarian: 12,
    adg: 1.167,
    bcs: "3.5",
    umur: 18,
    varietas: "Limosin",
    createdAt: new Date(),
  },
  {
    id: "2",
    jenisSapi: "Domba",
    jenisKelamin: "Betina",
    tanggalDatang: "2024-02-01",
    tanggalKeluar: "2024-04-01",
    hargaBeli: 3000000,
    hargaJual: 3800000,
    bobotDatang: 35,
    bobotKeluar: 48,
    pakanHarian: 2.5,
    adg: 0.217,
    bcs: "3",
    umur: 12,
    varietas: "Merino",
    createdAt: new Date(),
  },
  {
    id: "3",
    jenisSapi: "Sapi",
    jenisKelamin: "Betina",
    tanggalDatang: "2024-03-10",
    tanggalKeluar: "2024-05-10",
    hargaBeli: 14000000,
    hargaJual: 17500000,
    bobotDatang: 230,
    bobotKeluar: 295,
    pakanHarian: 11,
    adg: 1.065,
    bcs: "3.5",
    umur: 20,
    varietas: "Simental",
    createdAt: new Date(),
  },
];

export default function LivestockChartExample() {
  return (
    <div className="p-4 w-full">
      <LivestockChart data={mockData} />
    </div>
  );
}
