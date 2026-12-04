import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Select from "react-select";
import { brandSelectTheme, compactSelectStyles, useDebouncedValue, type Option, type PermissionRequirement } from "@/features/shared/shared";
import { usePermissions } from "@/features/shared/hooks/usePermission";
import { PermissionNotice } from "./PermissionNotice";

type Props = {
    label: string;
    queryKey: string;
    search: (term: string) => Promise<Option[]>;
    value: Option | null;
    onChange: (option: Option | null) => void;
    placeholder?: string;
    noOptionsMessage?: string;
    requiredPermission?: PermissionRequirement;
};

export function AsyncSelectFilter({
    label,
    queryKey,
    search,
    value,
    onChange,
    placeholder = 'Escribe para buscar',
    noOptionsMessage = 'Sin resultados',
    requiredPermission
}: Props) {
    const { hasPermission } = usePermissions();
    const locked = requiredPermission ? !hasPermission(requiredPermission) : false;
    const [term, setTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const debouncedTerm = useDebouncedValue(term.trim());

    const { data: options = [], isFetching, isError } = useQuery({
        queryKey: [queryKey, debouncedTerm],
        queryFn: () => search(debouncedTerm),
        enabled: isOpen && !locked,
        placeholderData: keepPreviousData
    });

    return (
        <div className="flex flex-col gap-1">
            <Select<Option, false>
                aria-label={label}
                options={options}
                value={value}
                onChange={onChange}
                onInputChange={setTerm}
                onMenuOpen={() => setIsOpen(true)}
                onMenuClose={() => setIsOpen(false)}
                filterOption={null}
                isLoading={isFetching}
                isDisabled={locked}
                isClearable
                isSearchable
                placeholder={placeholder}
                noOptionsMessage={() => isError ? 'No se pudo completar la búsqueda. Intenta de nuevo.' : noOptionsMessage}
                loadingMessage={() => 'Buscando…'}
                menuPortalTarget={document.body}
                styles={compactSelectStyles}
                theme={brandSelectTheme}
            />

            {locked && requiredPermission && <PermissionNotice permission={requiredPermission} />}
        </div>
    );
}
