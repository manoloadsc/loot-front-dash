export default function SellBox({title, value}: {title: string, value: string}) {
  return (
    <div className="flex flex-col gap-1 border border-foreground/30 bg-foreground/10 rounded-md p-2 w-32 h-fit">
      <p>{title}</p>
      <p className="font-bold text-ellipsis">{value}</p>
    </div>
  )
}
