type Props = {
  title: string;
  subtitle?: string;
};

export default function SectionTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div className="mb-10">

      <h2
        className="
        text-4xl
        font-black
        tracking-[4px]
        "
      >
        {title}
      </h2>

      {subtitle && (

        <p
          className="
          mt-3
          text-gray-400
          "
        >
          {subtitle}
        </p>

      )}

    </div>
  );
}