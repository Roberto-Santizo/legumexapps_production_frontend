export function LoginBackdrop() {
    return (
        <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
        >
            <defs>
                <linearGradient id="login-ring-primary" x1="0" y1="0" x2="1" y2="1" className="text-brand">
                    <stop offset="0" stopColor="currentColor" stopOpacity="0.75" />
                    <stop offset="0.55" stopColor="currentColor" stopOpacity="0.25" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="login-ring-secondary" x1="1" y1="0" x2="0" y2="1" className="text-brand-soft">
                    <stop offset="0" stopColor="currentColor" stopOpacity="0.22" />
                    <stop offset="1" stopColor="currentColor" stopOpacity="0" />
                </linearGradient>
                <filter id="login-ring-soften" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="6" />
                </filter>
            </defs>
            <g filter="url(#login-ring-soften)">
                <circle cx="330" cy="120" r="320" stroke="url(#login-ring-primary)" strokeWidth="120" />
                <circle cx="1010" cy="780" r="270" stroke="url(#login-ring-secondary)" strokeWidth="96" />
            </g>
            <circle cx="330" cy="120" r="470" className="stroke-brand-soft" strokeOpacity="0.12" strokeWidth="1.5" />
            <circle cx="1010" cy="780" r="400" className="stroke-brand-soft" strokeOpacity="0.1" strokeWidth="1.5" />
        </svg>
    );
}
