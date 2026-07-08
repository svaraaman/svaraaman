import { TriangleAlert } from "lucide-react";

interface Props {
    message: string;
}

export default function ErrorState({
    message,
}: Props) {
    return (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4">
            <div className="flex gap-3">
                <TriangleAlert className="mt-0.5 h-5 w-5 text-destructive" />

                <p className="text-sm">
                    {message}
                </p>
            </div>
        </div>
    );
}