import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { CalendarDays } from 'lucide-react';
import Calendar04 from './CalendarComponent';


export default function CalendarFilter() {
    return (
        <div>
            <Select defaultValue="1">
                <SelectTrigger className="w-full sm:w-[180px] bg-background rounded-lg">
                    <div className="flex items-center">
                        <CalendarDays size={20} className="mr-2 shrink-0" />
                        <SelectValue placeholder="Periodo" className="text-start" />
                    </div>
                </SelectTrigger>
                <SelectContent
                    align="end"
                    className="text-start min-h-[500px] rounded-lg mt-1"
                >
                    <SelectGroup>
                        <SelectItem className="hover:bg-foreground/5" value="1">
                            Hoje
                        </SelectItem>
                        <SelectItem className="hover:bg-foreground/5" value="7">
                            7 dias
                        </SelectItem>
                        <SelectItem className="hover:bg-foreground/5" value="30">
                            Esse mês
                        </SelectItem>
                        <SelectItem className="hover:bg-foreground/5" value="90">
                            Último mês
                        </SelectItem>
                        <SelectItem className="hover:bg-foreground/5" value="365">
                            Esse ano
                        </SelectItem>
                        <SelectItem className="hover:bg-foreground/5" value="0">
                            Tempo todo
                        </SelectItem>
                    </SelectGroup>
                    <Separator className="my-2" />
                    <SelectGroup >
                        <Calendar04 />
                    </SelectGroup>
                </SelectContent>
            </Select>
        </div>
    )
}
