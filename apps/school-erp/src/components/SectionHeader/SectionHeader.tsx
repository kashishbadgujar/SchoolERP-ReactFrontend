type PropsType = {
  title: string;
};

function SectionHeader({ title }: PropsType) {
  return (
    <div className="w-full mb-6 border-b border-[var(--color-grey)] pb-1">
      <h2 className="text-lg font-semibold text-[var(--color-black)]">{title}</h2>
    </div>
  );
}

export default SectionHeader;
