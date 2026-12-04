import { Table, Tbody, Td, Th, Thead, Tr } from "@/features/shared/shared";
import type { Sku } from "@/features/skus/skus";
import { Link } from "react-router-dom";

type Props = {
    skus: Sku[];
}

export function ClientSkusTable({ skus }: Props) {
    return (
        <Table>
            <Thead>
                <Th text="Código" />
                <Th text="Producto" />
                <Th text="Presentación" />
                <Th text="Cajas por Tarima" />
            </Thead>

            <Tbody>
                {skus.map(sku => (
                    <Tr key={sku.id}>
                        <Td>
                            <Link
                                to={`/skus/${sku.code}`}
                                className="font-mono font-medium text-brand hover:text-brand-strong hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                            >
                                {sku.code}
                            </Link>
                        </Td>
                        <Td>{sku.product_name}</Td>
                        <Td>{sku.presentation ?? 'Sin presentación'}</Td>
                        <Td>{sku.boxes_per_pallet ?? 'No paletizado'}</Td>
                    </Tr>
                ))}
            </Tbody>
        </Table>
    )
}
