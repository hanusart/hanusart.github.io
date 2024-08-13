export default function page({ params }: { params: { id: string } }) {
  return (
    <div className="h-10 w-full bg-red-500 text-[20px] text-black">
      {params.id}
    </div>
  );
}
