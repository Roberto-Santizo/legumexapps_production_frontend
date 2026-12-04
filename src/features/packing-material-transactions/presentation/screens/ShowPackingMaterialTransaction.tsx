import { Loading, useNotification } from "@/features/shared/shared";
import { PackingMaterialTransactionDocument, PackingMaterialTransactionInfoCard, PackingMaterialTransactionItemsTable, packingMaterialTransactionProvider } from "@/features/packing-material-transactions/packing-material-transactions";
import { PDFViewer } from "@react-pdf/renderer";
import { useParams, useSearchParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ModalUpdatePackingMaterialTransactionItem, packingMaterialTransactionItemProvider } from "@/features/packing-material-transaction-items/packing-material-transaction-items";

export function ShowPackingMaterialTransaction() {
    const { id } = useParams();
    const [searchParams, setSearchParams] = useSearchParams();
    const notification = useNotification();
    const itemId = searchParams.get('transactionItemId');

    const { data, isLoading } = useQuery({
        queryKey: ['getPackingMaterialTransactionById', id],
        queryFn: () => packingMaterialTransactionProvider.getPackingMaterialTransactionById(id!)
    });

    const { data: items, refetch } = useQuery({
        queryKey: ['getPackingMaterialTransactionItemsById', id],
        queryFn: () => packingMaterialTransactionItemProvider.getPackingMaterialTransactionItems('', '', id!)
    });

    const { mutate } = useMutation({
        mutationFn: (itemId: string) => packingMaterialTransactionItemProvider.deletePackingMaterialTransactionItemById(itemId),
        onSuccess: (message) => {
            notification.success(message);
            refetch();
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const handleDeleteItem = (itemId: string) => {
        notification.question('¿Desea eliminar el item?', 'Eliminar', 'El material dejará de formar parte de la boleta de la transacción', () => mutate(itemId));
    }

    const openUpdateModal = (itemId: number) => {
        searchParams.set('transactionItemId', `${itemId}`);
        setSearchParams(searchParams);
    }

    const closeUpdateModal = () => {
        searchParams.delete('transactionItemId');
        setSearchParams(searchParams);
    }

    if (isLoading) return <Loading />
    if (data && items) return (
        <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
            <PackingMaterialTransactionInfoCard transaction={data} items={items.data} />

            <div className="min-w-0 space-y-6">
                <section className="space-y-3">
                    <h2 className="text-[13px] font-semibold text-ink">
                        Materiales <span className="font-mono font-normal text-ink-subtle">· {items.data.length}</span>
                    </h2>

                    <ModalUpdatePackingMaterialTransactionItem
                        modal={!!itemId}
                        closeModal={closeUpdateModal}
                        refetch={refetch}
                        itemId={itemId ?? ''}
                    />

                    <PackingMaterialTransactionItemsTable
                        items={items.data}
                        onEdit={openUpdateModal}
                        onDelete={handleDeleteItem}
                    />
                </section>

                <section className="h-[calc(100vh-10rem)] overflow-hidden rounded-xl border border-line">
                    <PDFViewer width="100%" height="100%" showToolbar={false} className="border-0">
                        <PackingMaterialTransactionDocument transaction={data} items={items.data} />
                    </PDFViewer>
                </section>
            </div>
        </div>
    )
}
