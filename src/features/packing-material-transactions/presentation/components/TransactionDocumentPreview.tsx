import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import { FileDownIcon } from "lucide-react";
import { DESKTOP_QUERY, useMediaQuery } from "@/features/shared/shared";
import type { PackingMaterialTransactionItem } from "@/features/packing-material-transaction-items/packing-material-transaction-items";
import { PackingMaterialTransactionDocument, type PackingMaterialTransaction } from "@/features/packing-material-transactions/packing-material-transactions";

type Props = {
    transaction: PackingMaterialTransaction;
    items: PackingMaterialTransactionItem[];
}

export function TransactionDocumentPreview({ transaction, items }: Props) {
    const isDesktop = useMediaQuery(DESKTOP_QUERY);

    if (!isDesktop) return (
        <PDFDownloadLink
            document={<PackingMaterialTransactionDocument transaction={transaction} items={items} />}
            fileName={`boleta-${transaction.reference}.pdf`}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
            <FileDownIcon className="size-4 text-ink-muted" />
            Descargar boleta
        </PDFDownloadLink>
    );

    return (
        <section className="h-[calc(100vh-10rem)] overflow-hidden rounded-xl border border-line">
            <PDFViewer width="100%" height="100%" showToolbar={false} className="border-0">
                <PackingMaterialTransactionDocument transaction={transaction} items={items} />
            </PDFViewer>
        </section>
    );
}
