import { DetailRow } from "@/features/shared/shared";
import { getTransactionTypeLabel, PackingMaterialTransactionDocument, TransactionSignature, type PackingMaterialTransaction } from "@/features/packing-material-transactions/packing-material-transactions";
import type { PackingMaterialTransactionItem } from "@/features/packing-material-transaction-items/packing-material-transaction-items";
import { PDFDownloadLink } from "@react-pdf/renderer";
import { ClipboardList, DownloadIcon, UserRound, Warehouse } from "lucide-react";

type Props = {
    transaction: PackingMaterialTransaction;
    items: PackingMaterialTransactionItem[];
}

export function PackingMaterialTransactionInfoCard({ transaction, items }: Props) {
    return (
        <aside className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface lg:sticky lg:top-0">
            <div className="space-y-2 bg-brand px-5 pb-5 pt-4">
                <p className="text-[12px] font-medium text-white/80">{getTransactionTypeLabel(transaction.type)}</p>
                <h1 className="font-mono text-[20px] font-semibold tracking-tight text-white">{transaction.reference}</h1>
            </div>

            <dl className="divide-y divide-line px-5 text-[13px]">
                <DetailRow icon={<UserRound />} label="Responsable" value={transaction.responsable} />
                <DetailRow icon={<Warehouse />} label="Bodega" value={transaction.user_name} />
                <DetailRow icon={<ClipboardList />} label="Tarea" value={`#${transaction.weekly_plan_task_id}`} mono />
            </dl>

            <div className="space-y-1.5 border-t border-line px-5 py-4">
                <p className="text-[12px] text-ink-subtle">Observaciones</p>
                <p className="text-[13px] leading-relaxed text-ink">
                    {transaction.observations || <span className="text-ink-subtle">Sin observaciones</span>}
                </p>
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-line px-5 py-4">
                <TransactionSignature role="Encargado de bodega" name={transaction.user_name} signature={transaction.user_signature} />
                <TransactionSignature role="Responsable" name={transaction.responsable} signature={transaction.responsable_signature} />
            </div>

            <div className="border-t border-line bg-canvas/60 p-4">
                <PDFDownloadLink
                    document={<PackingMaterialTransactionDocument transaction={transaction} items={items} />}
                    fileName={`boleta-${transaction.reference}.pdf`}
                    className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-brand px-4 text-[13px] font-semibold text-white transition-colors hover:bg-brand-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&_svg]:size-4"
                >
                    {({ loading }) => (
                        <>
                            <DownloadIcon />
                            {loading ? 'Generando PDF' : 'Descargar PDF'}
                        </>
                    )}
                </PDFDownloadLink>
            </div>
        </aside>
    )
}
