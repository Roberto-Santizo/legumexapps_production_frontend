import { CustomFilledButton, CustomForm, Loading, Title, useNotification } from "@/features/shared/shared";
import { RecipientFormComponent, recipientProvider, toRecipientForm, type RecipientForm } from "@/features/recipients/recipients";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate, useParams } from "react-router-dom";

export function UpdateRecipient() {
    const { id } = useParams();
    const notification = useNotification();
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { data, isLoading } = useQuery({
        queryKey: ['getRecipientById', id],
        queryFn: () => recipientProvider.getRecipientById(id!)
    });

    const {
        handleSubmit,
        register,
        formState: { errors },
        setValues
    } = useForm<RecipientForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: RecipientForm) => recipientProvider.updateRecipientById(id!, payload),
        onSuccess: (message) => {
            notification.success(message);
            queryClient.invalidateQueries({ queryKey: ['getRecipientById', id] });
            navigate('/recipientes');
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    useEffect(() => {
        if (data) setValues(toRecipientForm(data));
    }, [data, setValues]);

    const onSubmit = (payload: RecipientForm) => mutate(payload);
    if (isLoading) return <Loading />
    if (data) return (
        <div className="space-y-5">
            <Title title="Actualizar Recipiente" subtitle="Actualiza el nombre y el peso en libras (LBS) del recipiente" />

            <CustomForm onSubmit={handleSubmit(onSubmit)}>
                <RecipientFormComponent register={register} errors={errors} />
                <CustomFilledButton type="submit" label="Guardar Cambios" disabled={isPending} />
            </CustomForm>
        </div>
    )
}
