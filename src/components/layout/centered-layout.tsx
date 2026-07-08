import { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export default function CenteredLayout({
    children,
}: Props) {
    return (
        <main className="flex min-h-screen items-center justify-center px-6">
            <div className="w-full max-w-lg">
                {children}
            </div>
        </main>
    );
}
