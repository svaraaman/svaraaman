import { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

export default function PublicLayout({
    children,
}: Props) {
    return (
        <main className="min-h-screen bg-background">
            {children}
        </main>
    );
}
