import { Can, DetailRow } from "@/features/shared/shared";
import { RecipientWeightValue, formatRecipientCreatedAt, type Recipient } from "@/features/recipients/recipients";
import { CalendarClock, PencilLine, UserRound } from "lucide-react";
import { Link } from "react-router-dom";

type Props = {
    recipient: Recipient;
}

export function RecipientInfoCard({ recipient }: Props) {
    const createdAt = formatRecipientCreatedAt(recipient.createdAt);

    return (
        <aside className="flex w-full max-w-md flex-col overflow-hidden rounded-xl border border-line bg-surface">
            <div className="space-y-4 bg-brand px-5 pb-5 pt-4">
                <div className="space-y-1">
                    <p className="text-[12px] font-semibold uppercase tracking-wide text-white/70">Recipiente</p>
                    <h1 className="text-[20px] font-semibold leading-snug tracking-tight text-white [text-wrap:balance]">{recipient.name}</h1>
                </div>

                <div className="rounded-lg bg-white/10 px-4 py-3">
                    <p className="text-[12px] font-medium text-white/70">Peso (LBS)</p>
                    <RecipientWeightValue weight={recipient.weight} className="text-[28px] font-semibold text-white [&_abbr]:text-white/70" />
                </div>
            </div>

            <dl className="divide-y divide-line px-5 text-[13px]">
                <DetailRow icon={<UserRound />} label="Registrado por" value={recipient.createdBy ?? <span className="text-ink-subtle">Sin registrar</span>} />
                <DetailRow icon={<CalendarClock />} label="Fecha de registro" value={createdAt ?? <span className="text-ink-subtle">Sin registrar</span>} />
            </dl>

            <Can permission="recipients.manage">
                <div className="border-t border-line bg-canvas/60 p-4">
                    <Link
                        to={`/recipientes/${recipient.id}/editar`}
                        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-line bg-surface text-[13px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&_svg]:text-ink-muted"
                    >
                        <PencilLine className="size-4" />
                        Editar
                    </Link>
                </div>
            </Can>
        </aside>
    )
}
