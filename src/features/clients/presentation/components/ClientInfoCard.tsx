import { Can, DetailRow } from "@/features/shared/shared";
import type { Client } from "@/features/clients/clients";
import { Building2, Hash, PencilLine } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
    client: Client;
}

export function ClientInfoCard({ client }: Props) {
    return (
        <aside className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface lg:sticky lg:top-0 lg:h-[calc(100dvh-3rem)]">
            <div className="space-y-2 bg-brand px-5 pb-5 pt-4">
                <p className="font-mono text-[12px] font-semibold tracking-wide text-white/80">Cliente #{client.id}</p>
                <h1 className="text-[20px] font-semibold leading-snug tracking-tight text-white [text-wrap:balance]">{client.name}</h1>
            </div>

            <dl className="divide-y divide-line px-5 text-[13px]">
                <DetailRow icon={<Building2 />} label="Nombre" value={client.name} />
                <DetailRow icon={<Hash />} label="Identificador" value={client.id} mono />
            </dl>

            <Can permission="clients.manage">
                <div className="border-t border-line bg-canvas/60 p-4 lg:mt-auto">
                    <Link
                        to={`/clientes/${client.id}/editar`}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface px-3.5 text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&_svg]:text-ink-muted"
                    >
                        <PencilLine className="size-4" />
                        Editar
                    </Link>
                </div>
            </Can>
        </aside>
    )
}
