import { authRepositoryProvider, login, LoginBackdrop, LoginBrandPanel, LoginFooter, LoginFormCard, type LoginForm } from "@/features/auth/auth";
import { useNotification } from "@/features/shared/shared";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import type { AppDispatch } from "@/config/config";

export function Login() {
    const { error } = useNotification();
    const dispatch = useDispatch<AppDispatch>();
    const today = new Date();

    const {
        handleSubmit,
        register,
        formState: { errors },
        setValue
    } = useForm<LoginForm>();

    const { mutate, isPending } = useMutation({
        mutationFn: (payload: LoginForm) => authRepositoryProvider.login(payload),
        onSuccess: (user) => {
            dispatch(login(user))
        },
        onError: (err) => {
            error(err.message);
            setValue('password', '');
        }
    });

    const onSubmit = (data: LoginForm) => mutate(data);

    return (
        <main className="flex min-h-screen bg-brand-ink">
            <div className="relative isolate flex flex-1 flex-col overflow-hidden bg-brand-ink text-canvas">
                <LoginBackdrop />

                <div className="grid flex-1 items-center gap-10 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16 lg:px-20 xl:px-28">
                    <LoginBrandPanel today={today} />
                    <LoginFormCard
                        onSubmit={handleSubmit(onSubmit)}
                        register={register}
                        errors={errors}
                        isPending={isPending}
                    />
                </div>

                <LoginFooter year={today.getFullYear()} />
            </div>
        </main>
    )
}
