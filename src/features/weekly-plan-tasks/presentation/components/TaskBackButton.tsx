import { ArrowLeftIcon } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

type Props = {
    fallback: string;
}

const FIRST_ENTRY_KEY = 'default';

export function TaskBackButton({ fallback }: Props) {
    const navigate = useNavigate();
    const { key } = useLocation();

    const handleBack = () => {
        if (key === FIRST_ENTRY_KEY) navigate(fallback);
        else navigate(-1);
    };

    return (
        <button
            type="button"
            onClick={handleBack}
            aria-label="Volver"
            className="flex size-12 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-xl border border-line-strong bg-surface text-ink active:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
            <ArrowLeftIcon className="size-6" aria-hidden="true" />
        </button>
    )
}
