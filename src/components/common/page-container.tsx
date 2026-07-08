interface Props {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export default function PageContainer({
  title,
  description,
  children,
}: Props) {
  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <h2 className="text-3xl font-bold">
          {title}
        </h2>

        {description && (
          <p className="mt-2 text-neutral-500">
            {description}
          </p>
        )}
      </div>

      {children}
    </div>
  );
}