import { CustomFilledButton, CustomForm, Title, useNotification } from "@/features/shared/shared";
import { RecipientFormComponent, recipientProvider, type RecipientForm } from "@/features/recipients/recipients";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

export function CreateRecipient() {
    const notification = useNotification();
    const navigate = useNavigate();

    const {
        handleSubmit,
        register,
        formState: { errors }
    } = useForm<RecipientForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: RecipientForm) => recipientProvider.createRecipient(payload),
        onSuccess: (message) => {
            notification.success(message);
            navigate('/recipientes');
        },
        onError: (err) => {
            notification.error(err.message);
        }
    });

    const onSubmit = (payload: RecipientForm) => mutate(payload);
    return (
        <div className="space-y-5">
            <Title title="Crear Recipiente" subtitle="Registra un nuevo recipiente y su peso en libras (LBS)" />

            <CustomForm onSubmit={handleSubmit(onSubmit)}>
                <RecipientFormComponent register={register} errors={errors} />
                <CustomFilledButton type="submit" label="Crear" disabled={isPending} />
            </CustomForm>
        </div>
    )
}
