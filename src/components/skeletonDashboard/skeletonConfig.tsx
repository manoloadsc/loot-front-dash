import { Skeleton } from '../ui/skeleton';
import { Separator } from '../ui/separator';


export default function SkeletonConfig() {
  return (
    <div className="flex flex-col w-full h-[calc(100vh-64px)] animate-pulse px-2 py-2 sm:px-4 md:px-8 md:py-6">
        <div className="flex flex-col w-full h-full gap-4">
            <div className="w-full flex flex-col gap-2">
                <Skeleton className="h-8 w-48 rounded-full bg-foreground/30" />
                <Skeleton className="h-4 w-72 rounded-full bg-foreground/30" />
            </div>

            <Separator className='bg-foreground/30' />

            <div className="w-full flex flex-col gap-2">
            <Skeleton className="h-8 w-48 rounded-full bg-foreground/30" />
            <Skeleton className="h-4 w-64 rounded-full bg-foreground/30" />

            </div>

            <Skeleton className="h-36 w-96 rounded-xl bg-foreground/30" />

        </div>
    </div>
  )
}
