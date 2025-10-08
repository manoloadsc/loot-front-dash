import { CampaignMetrics } from "@/types/dashboardTypes";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { ArrowUpDown } from "lucide-react";
import { formatCurrencyBRL } from "@/utils/formatNumber";

interface TableAdsProps {
    data: CampaignMetrics[];
}

export default function TableAds({ data }: TableAdsProps) {
    return (
        <Table>
            <TableHeader className="border-none">
                <TableRow>
                    <TableHead className="text-center border-r border-foreground/30 text-foreground">
                        <div className="flex gap-2 justify-center rounded-xl">
                            Nome da campanha <ArrowUpDown className="h4 w-4" />
                        </div>
                    </TableHead>
                    <TableHead className="text-center border-r border-foreground/30 text-foreground m-auto">
                        <div className="flex gap-2 justify-center">
                            Valor diário <ArrowUpDown className="h4 w-4" />
                        </div>
                    </TableHead>
                    <TableHead className="text-center border-r border-foreground/30 text-foreground">
                        <div className="flex gap-2 justify-center">
                            Custo por venda <ArrowUpDown className="h4 w-4" />
                        </div>
                    </TableHead>
                    <TableHead className="text-center border-r border-foreground/30 text-foreground">
                        <div className="flex gap-2 justify-center">
                            Faturamento total <ArrowUpDown className="h4 w-4" />
                        </div>
                    </TableHead>
                    <TableHead className="text-center border-r border-foreground/30 text-foreground">
                        <div className="flex gap-2 justify-center">
                            Taxa de conversão <ArrowUpDown className="h4 w-4" />
                        </div>
                    </TableHead>
                    <TableHead className="text-center text-foreground">
                        <div className="flex gap-2 justify-center">
                            Número de vendas <ArrowUpDown className="h4 w-4" />
                        </div>
                    </TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map((item, index) => (
                    <TableRow key={index}>
                        <TableCell className="text-center">{item.campaignName}</TableCell>
                        <TableCell className="text-center">{formatCurrencyBRL(item.dailyValue)}</TableCell>
                        <TableCell className="text-center">{formatCurrencyBRL(item.costPerSale)}</TableCell>
                        <TableCell className="text-center">{formatCurrencyBRL(item.totalRevenue)}</TableCell>
                        <TableCell className="text-center">{item.conversionRate}%</TableCell>
                        <TableCell className="text-center">{item.salesCount}</TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}