import { authRepositoryProvider, login, LoginBackdrop, LoginFormCard, type LoginForm } from "@/features/auth/auth";
import { FadeInUp, useNotification } from "@/features/shared/shared";
import { MotionConfig } from "framer-motion";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import type { AppDispatch } from "@/config/config";

export function Login() {
    const { error } = useNotification();
    const dispatch = useDispatch<AppDispatch>();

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
        <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-brand-ink px-4 py-18 sm:px-6">
            <LoginBackdrop />

            <div className="w-full max-w-md">
                <MotionConfig reducedMotion="user">
                    <FadeInUp>
                        <LoginFormCard
                            onSubmit={handleSubmit(onSubmit)}
                            register={register}
                            errors={errors}
                            isPending={isPending}
                        />
                    </FadeInUp>
                </MotionConfig>
            </div>
        </main>
    )
}
