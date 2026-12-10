import type { FormEventHandler } from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { LoginFormComponent, type LoginForm } from "@/features/auth/auth";
import { CustomFilledButton } from "@/features/shared/shared";

type Props = {
    onSubmit: FormEventHandler<HTMLFormElement>;
    register: UseFormRegister<LoginForm>;
    errors: FieldErrors<LoginForm>;
    isPending: boolean;
};

export function LoginFormCard({ onSubmit, register, errors, isPending }: Props) {
    return (
        <section className="w-full rounded-2xl bg-surface p-6 text-ink shadow-[0_32px_64px_-24px_rgba(4,32,26,0.6)] sm:p-9">
            <form className="flex flex-col gap-8" onSubmit={onSubmit} noValidate>
                <LoginFormComponent register={register} errors={errors} />
                <div className="flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-ink-muted sm:max-w-[13rem]">
                        ¿Olvidaste tu contraseña? <span className="font-semibold text-ink">Pide a administración</span> que la restablezca.
                    </p>
                    <CustomFilledButton label="Iniciar sesión" type="submit" disabled={isPending} className="py-2.5 sm:px-8" />
                </div>
            </form>
        </section>
    );
}
