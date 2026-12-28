import backdropUrl from "@/assets/images/login-produccion.svg";

export function LoginBackdrop() {
    return (
        <img
            src={backdropUrl}
            alt=""
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover"
        />
    );
}
