import { AlertTriangleIcon } from "lucide-react";

type Props = {
    errors: string[];
}

export function PackingMaterialReturnErrorList({ errors }: Props) {
    if (errors.length === 0) return null;

    return (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-red-800">
                <AlertTriangleIcon className="size-4" />
                No se registró la devolución
            </div>
            <ul className="mt-2 space-y-1 pl-6 text-[12.5px] text-red-700">
                {errors.map(error => (
                    <li key={error} className="list-disc">{error}</li>
                ))}
            </ul>
        </div>
    )
}
