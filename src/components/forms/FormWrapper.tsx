function FormWrapper({
  children,
  direction = "col",
}: {
  children: React.ReactNode;
  direction?: "col" | "row";
}) {
  const DIR = { col: "flex-col", row: "flex-row items-center" };
  return (
    <div className={`w-full flex ${DIR[direction]} gap-1`}>{children}</div>
  );
}

export default FormWrapper;
