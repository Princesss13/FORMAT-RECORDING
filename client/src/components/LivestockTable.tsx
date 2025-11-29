import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import { LivestockRecord } from "@shared/schema";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface LivestockTableProps {
  data: LivestockRecord[];
  onDelete: (id: string) => void;
  isDeleting?: boolean;
}

export function LivestockTable({ data, onDelete, isDeleting }: LivestockTableProps) {
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("id-ID");
  };

  const formatNumber = (num: number | null) => {
    if (num === null || num === undefined) return "-";
    return num.toLocaleString("id-ID");
  };

  return (
    <div className="rounded-md border overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="whitespace-nowrap">Jenis</TableHead>
              <TableHead className="whitespace-nowrap">Kelamin</TableHead>
              <TableHead className="whitespace-nowrap">Tgl Datang</TableHead>
              <TableHead className="whitespace-nowrap">Tgl Keluar</TableHead>
              <TableHead className="whitespace-nowrap">Harga Beli</TableHead>
              <TableHead className="whitespace-nowrap">Harga Jual</TableHead>
              <TableHead className="whitespace-nowrap">Bobot Datang (kg)</TableHead>
              <TableHead className="whitespace-nowrap">Bobot Keluar (kg)</TableHead>
              <TableHead className="whitespace-nowrap">Pakan/Hari (kg)</TableHead>
              <TableHead className="whitespace-nowrap">ADG (kg/hari)</TableHead>
              <TableHead className="whitespace-nowrap">BCS</TableHead>
              <TableHead className="whitespace-nowrap">Umur (bln)</TableHead>
              <TableHead className="whitespace-nowrap">Varietas</TableHead>
              <TableHead className="whitespace-nowrap w-20">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={14} className="text-center py-8 text-muted-foreground">
                  Belum ada data ternak
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow key={row.id} className="hover-elevate">
                  <TableCell className="font-medium" data-testid={`text-jenis-${row.id}`}>{row.jenisSapi}</TableCell>
                  <TableCell data-testid={`text-kelamin-${row.id}`}>{row.jenisKelamin || "-"}</TableCell>
                  <TableCell data-testid={`text-tanggal-datang-${row.id}`}>{formatDate(row.tanggalDatang)}</TableCell>
                  <TableCell data-testid={`text-tanggal-keluar-${row.id}`}>{formatDate(row.tanggalKeluar)}</TableCell>
                  <TableCell data-testid={`text-harga-beli-${row.id}`}>{formatNumber(row.hargaBeli)}</TableCell>
                  <TableCell data-testid={`text-harga-jual-${row.id}`}>{formatNumber(row.hargaJual)}</TableCell>
                  <TableCell data-testid={`text-bobot-datang-${row.id}`}>{formatNumber(row.bobotDatang)}</TableCell>
                  <TableCell data-testid={`text-bobot-keluar-${row.id}`}>{formatNumber(row.bobotKeluar)}</TableCell>
                  <TableCell data-testid={`text-pakan-${row.id}`}>{formatNumber(row.pakanHarian)}</TableCell>
                  <TableCell data-testid={`text-adg-${row.id}`}>
                    {row.adg !== null && row.adg !== undefined ? row.adg.toFixed(3) : "-"}
                  </TableCell>
                  <TableCell data-testid={`text-bcs-${row.id}`}>{row.bcs || "-"}</TableCell>
                  <TableCell data-testid={`text-umur-${row.id}`}>{row.umur !== null ? row.umur : "-"}</TableCell>
                  <TableCell data-testid={`text-varietas-${row.id}`}>{row.varietas || "-"}</TableCell>
                  <TableCell>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="icon"
                          disabled={isDeleting}
                          data-testid={`button-delete-${row.id}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Hapus Data Ternak</AlertDialogTitle>
                          <AlertDialogDescription>
                            Apakah Anda yakin ingin menghapus data ternak ini? Tindakan ini tidak dapat dibatalkan.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel data-testid="button-cancel-delete">Batal</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => onDelete(row.id)}
                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            data-testid="button-confirm-delete"
                          >
                            Hapus
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
