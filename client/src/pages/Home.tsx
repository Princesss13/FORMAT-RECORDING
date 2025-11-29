import { useState, useMemo } from "react";
import { LivestockTable } from "@/components/LivestockTable";
import { LivestockForm } from "@/components/LivestockForm";
import { LivestockChart } from "@/components/LivestockChart";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PlusCircle, Table as TableIcon, Search, X, LineChart } from "lucide-react";
import { LivestockRecord, InsertLivestock } from "@shared/schema";

//todo: remove mock functionality
const mockLivestock: LivestockRecord[] = [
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
  {
    id: "4",
    jenisSapi: "Kambing",
    jenisKelamin: "Jantan",
    tanggalDatang: "2024-04-05",
    tanggalKeluar: "2024-06-05",
    hargaBeli: 2500000,
    hargaJual: 3200000,
    bobotDatang: 28,
    bobotKeluar: 38,
    pakanHarian: 2,
    adg: 0.164,
    bcs: "3",
    umur: 10,
    varietas: "Etawa",
    createdAt: new Date(),
  },
];

export default function Home() {
  //todo: remove mock functionality
  const [livestock, setLivestock] = useState<LivestockRecord[]>(mockLivestock);
  const [activeTab, setActiveTab] = useState("table");
  const [searchQuery, setSearchQuery] = useState("");

  const handleAddLivestock = (data: InsertLivestock) => {
    //todo: remove mock functionality - calculate ADG
    let adg = null;
    if (data.bobotDatang && data.bobotKeluar && data.tanggalDatang && data.tanggalKeluar) {
      const start = new Date(data.tanggalDatang);
      const end = new Date(data.tanggalKeluar);
      const days = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
      if (days > 0) {
        adg = (data.bobotKeluar - data.bobotDatang) / days;
      }
    }

    const newRecord: LivestockRecord = {
      id: Date.now().toString(),
      jenisSapi: data.jenisSapi,
      jenisKelamin: data.jenisKelamin || null,
      tanggalDatang: data.tanggalDatang || null,
      tanggalKeluar: data.tanggalKeluar || null,
      hargaBeli: data.hargaBeli ?? null,
      hargaJual: data.hargaJual ?? null,
      bobotDatang: data.bobotDatang ?? null,
      bobotKeluar: data.bobotKeluar ?? null,
      pakanHarian: data.pakanHarian ?? null,
      adg,
      bcs: data.bcs || null,
      umur: data.umur ?? null,
      varietas: data.varietas || null,
      createdAt: new Date(),
    };

    setLivestock([...livestock, newRecord]);
    setActiveTab("table");
    console.log("New livestock added:", newRecord);
  };

  const handleDeleteLivestock = (id: string) => {
    setLivestock(livestock.filter((item) => item.id !== id));
    console.log("Livestock deleted:", id);
  };

  const filteredLivestock = useMemo(() => {
    if (!searchQuery.trim()) return livestock;
    
    const query = searchQuery.toLowerCase();
    return livestock.filter((item) => {
      return (
        item.jenisSapi?.toLowerCase().includes(query) ||
        item.jenisKelamin?.toLowerCase().includes(query) ||
        item.varietas?.toLowerCase().includes(query) ||
        item.bcs?.toLowerCase().includes(query)
      );
    });
  }, [livestock, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground" data-testid="text-title">
              Recording Ternak
            </h1>
            <p className="text-sm text-muted-foreground" data-testid="text-subtitle">
              Sistem Pencatatan Data Ternak Sapi, Domba, dan Kambing
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Card>
          <CardHeader>
            <CardTitle>Manajemen Data Ternak</CardTitle>
            <CardDescription>Kelola data recording ternak Anda dengan mudah</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full max-w-2xl grid-cols-3">
                <TabsTrigger value="table" className="gap-2" data-testid="tab-data-ternak">
                  <TableIcon className="h-4 w-4" />
                  Data Ternak
                </TabsTrigger>
                <TabsTrigger value="chart" className="gap-2" data-testid="tab-grafik">
                  <LineChart className="h-4 w-4" />
                  Grafik
                </TabsTrigger>
                <TabsTrigger value="add" className="gap-2" data-testid="tab-tambah-data">
                  <PlusCircle className="h-4 w-4" />
                  Tambah Data
                </TabsTrigger>
              </TabsList>

              <TabsContent value="table" className="mt-6 space-y-4">
                <div className="flex items-center gap-2">
                  <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="search"
                      placeholder="Cari berdasarkan jenis, kelamin, varietas, atau BCS..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                      data-testid="input-search"
                    />
                  </div>
                  {searchQuery && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setSearchQuery("")}
                      data-testid="button-clear-search"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>

                {/* Sapi Section */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-primary" />
                    Sapi (Cattle)
                  </h3>
                  <LivestockTable 
                    data={filteredLivestock.filter(item => item.jenisSapi === "Sapi")} 
                    onDelete={handleDeleteLivestock} 
                  />
                </div>

                {/* Domba Section */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-accent" />
                    Domba (Sheep)
                  </h3>
                  <LivestockTable 
                    data={filteredLivestock.filter(item => item.jenisSapi === "Domba")} 
                    onDelete={handleDeleteLivestock} 
                  />
                </div>

                {/* Kambing Section */}
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: "hsl(var(--chart-3))" }} />
                    Kambing (Goats)
                  </h3>
                  <LivestockTable 
                    data={filteredLivestock.filter(item => item.jenisSapi === "Kambing")} 
                    onDelete={handleDeleteLivestock} 
                  />
                </div>
              </TabsContent>

              <TabsContent value="chart" className="mt-6">
                <LivestockChart data={livestock} />
              </TabsContent>

              <TabsContent value="add" className="mt-6">
                <LivestockForm onSubmit={handleAddLivestock} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
