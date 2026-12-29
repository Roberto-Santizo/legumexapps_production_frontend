import { TriangleAlertIcon } from "lucide-react";

type Props = {
    lineName: string;
}

export function CopyLineConfigurationNotice({ lineName }: Props) {
    return (
        <div className="flex items-start gap-3 rounded-lg bg-amber-50 px-4 py-3 text-sm text-amber-800 ring-1 ring-inset ring-amber-200">
            <TriangleAlertIcon className="mt-0.5 size-4 shrink-0" />
            <div className="min-w-0 space-y-1">
                <p className="font-semibold">Se reemplazará la configuración de {lineName}</p>
                <p>Los campos de captura y actividades que tenga ahora se eliminarán. Las posiciones, configuraciones y líneas relacionadas no cambian.</p>
            </div>
        </div>
    )
}
