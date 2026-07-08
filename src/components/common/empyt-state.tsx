import { Inbox } from "lucide-react";

interface Props {
    title: string;
    description: string;
}

export default function EmptyState({
    title,
    description,
}: Props) {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-center">
            <Inbox className="mb-4 h-12 w-12 text-muted-foreground" />

            <h3 className="font-semibold">
                {title}
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
                {description}
            </p>
        </div>
    );
}
