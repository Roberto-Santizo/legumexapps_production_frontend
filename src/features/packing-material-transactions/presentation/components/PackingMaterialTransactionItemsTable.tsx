import { ActionsMenu, Table, Tbody, Td, Th, Thead, Tr } from "@/features/shared/shared";
import type { PackingMaterialTransactionItem } from "@/features/packing-material-transaction-items/packing-material-transaction-items";
import { EditIcon, PackageSearch, TrashIcon } from "lucide-react";

type Props = {
    items: PackingMaterialTransactionItem[];
    onEdit: (itemId: number) => void;
    onDelete: (itemId: string) => void;
}

export function PackingMaterialTransactionItemsTable({ items, onEdit, onDelete }: Props) {
    if (!items.length) return (
        <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-surface py-10 text-center">
            <PackageSearch className="size-6 text-ink-subtle" />
            <p className="text-sm text-ink-muted">No hay materiales registrados en la transacción</p>
        </div>
    )

    return (
        <Table>
            <Thead>
                <Th text="Código" />
                <Th text="Material" />
                <Th text="Lote" />
                <Th text="Destino" />
                <Th text="Cantidad" />
                <Th text="" />
            </Thead>

            <Tbody>
                {items.map(item => (
                    <Tr key={item.id}>
                        <Td>{item.packing_material_code ?? '-'}</Td>
                        <Td>{item.packing_material_name ?? '-'}</Td>
                        <Td>{item.lote}</Td>
                        <Td>{item.destination ?? '-'}</Td>
                        <Td>{item.quantity}</Td>
                        <Td>
                            <ActionsMenu
                                items={[
                                    { label: "Editar", permission: "packing-material-transactions.manage", icon: <EditIcon />, onClick: () => onEdit(item.id), danger: false },
                                    { label: "Eliminar", permission: "packing-material-transactions.manage", icon: <TrashIcon />, onClick: () => onDelete(`${item.id}`), danger: true },
                                ]}
                            />
                        </Td>
                    </Tr>
                ))}
            </Tbody>
        </Table>
    )
}
