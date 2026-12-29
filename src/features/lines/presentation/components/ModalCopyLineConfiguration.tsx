import { CustomFilledButton, CustomForm, Modal, SelectFormField } from "@/features/shared/shared";
import { captureTypeLabels } from "@/features/capture-fields/capture-fields";
import { CopyLineConfigurationNotice, copySourceLineOptions, linesQueryKey, linesRepositoryProvider, useCopyLineConfiguration, type CopyLineConfigurationForm, type Line } from "@/features/lines/lines";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";

type Props = {
    open: boolean;
    close: () => void;
    line: Line;
}

export function ModalCopyLineConfiguration({ open, close, line }: Props) {
    const {
        handleSubmit,
        control,
        reset,
        formState: { errors }
    } = useForm<CopyLineConfigurationForm>();

    const handleClose = () => {
        reset();
        close();
    };

    const { copyConfiguration, isCopying } = useCopyLineConfiguration({ line, onSuccess: handleClose });

    const { data, isLoading, isError, error } = useQuery({
        queryKey: linesQueryKey,
        queryFn: () => linesRepositoryProvider.getLines('', ''),
        enabled: open,
        retry: false
    });

    const options = copySourceLineOptions(data?.data ?? [], line);
    const captureTypeLabel = captureTypeLabels[line.capture_type];

    const onSubmit = (form: CopyLineConfigurationForm) => copyConfiguration(form);

    return (
        <Modal modal={open} closeModal={handleClose} title="Copiar configuración" width="sm:max-w-lg">
            {isLoading && <div className="h-40 animate-pulse rounded-xl bg-canvas motion-reduce:animate-none" />}

            {isError && <p className="text-sm text-red-500">{error.message}</p>}

            {data && options.length === 0 && (
                <p className="rounded-xl border border-dashed border-line-strong px-5 py-8 text-center text-sm text-ink-muted">
                    No hay otras líneas con familia de captura {captureTypeLabel} para copiar.
                </p>
            )}

            {data && options.length > 0 && (
                <CustomForm onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <SelectFormField<CopyLineConfigurationForm>
                            name="source_line_id"
                            label="Línea base"
                            options={options}
                            control={control}
                            validation={{ required: 'La línea base es obligatoria.' }}
                            errorMessage={errors.source_line_id?.message}
                        />
                        <p className="mt-1 text-xs text-ink-muted">
                            Busca por código o nombre. Solo aparecen líneas con familia de captura {captureTypeLabel}.
                        </p>
                    </div>

                    <CopyLineConfigurationNotice lineName={line.name} />

                    <CustomFilledButton type="submit" label="Reemplazar configuración" disabled={isCopying} fullWitdh />
                </CustomForm>
            )}
        </Modal>
    )
}
