import type { FormEventHandler } from "react";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { LoginCardHeader, LoginFormComponent, type LoginForm } from "@/features/auth/auth";
import { CustomFilledButton } from "@/features/shared/shared";

type Props = {
    onSubmit: FormEventHandler<HTMLFormElement>;
    register: UseFormRegister<LoginForm>;
    errors: FieldErrors<LoginForm>;
    isPending: boolean;
};

export function LoginFormCard({ onSubmit, register, errors, isPending }: Props) {
    return (
        <section className="flex w-full flex-col gap-6 rounded-2xl bg-surface px-6 py-8 shadow-2xl sm:px-10 sm:pt-12">
            <LoginCardHeader />

            <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
                <LoginFormComponent register={register} errors={errors} />
                <CustomFilledButton
                    label="Iniciar Sesión"
                    type="submit"
                    disabled={isPending}
                    fullWitdh
                    className="min-h-11"
                />
            </form>

            <p className="text-balance text-center text-xs text-ink-muted">
                ¿Problemas para ingresar? Contacte al departamento de TI.
            </p>
        </section>
    );
}
