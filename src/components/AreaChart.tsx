import { Area, AreaChart, CartesianGrid, XAxis, Brush, YAxis } from "recharts"

import {
  Card,
  CardContent,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
} from "@/components/ui/chart"
import { DailySales } from "@/contexts/DashboardContext"
import { useTheme } from "./theme-provider"
import { formatCurrencyBRL } from "@/utils/formatNumber"
import { formatDateTimeChart } from "@/utils/formatDate"

interface chartProps {
  data: DailySales[]
  unit: string
}

const chartConfig = {
  salesCount: {
    label: "Sales Count",
    color: "hsl(var(--chart-1))", // Cor para salesCount
  },
  totalAmount: {
    label: "Total Amount",
    color: "hsl(var(--chart-2))", // Cor para totalAmount
  },
} satisfies ChartConfig

export function AreaChartComponent({ data, unit }: chartProps) {

  const CustomTooltip = ({ payload, label }: any) => {
    if (payload && payload.length) {
      const { salesCount, totalAmount } = payload[0].payload
      return (
        <div className="bg-card px-4 py-2 rounded-lg flex flex-col gap-1 border border-foreground/30">
          <div className="flex gap-2">
            <p>Data: </p>
            <p>{formatDateTimeChart(label)}</p>
          </div>
          <div className="flex gap-2">
            <p>Contagem de Vendas: </p>
            <p>{salesCount}</p>
          </div>
          <div className="flex gap-2">
            <p>Total Vendido (R$)</p>
            <p>{formatCurrencyBRL(totalAmount)}</p>
          </div>
        </div>
      )
    }
    return null
  }

  const { theme } = useTheme()
  return (
    <Card className="bg-dark border-none">
      <CardContent className="h-[160px] flex justify-center p-0 w-full">
        <ChartContainer className="h-full w-full" config={chartConfig}>
          <AreaChart
            accessibilityLayer
            data={data}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              lang="pt-BR"
              local="pt-BR"
              tickMargin={8}
              tickFormatter={(values) => formatDateTimeChart(values)}
            />
            <YAxis
              dataKey={unit}
              tickMargin={8}
              tickLine={false}
              axisLine={false}
              lang="pt-BR"
              local="pt-BR"
              tickFormatter={(value) => unit === 'totalAmount' ? formatCurrencyBRL(value) : value}
              domain={['auto', 'auto']}
            />
            <ChartTooltip
              cursor={true}
              content={<CustomTooltip indicator="dot" />}
            />
            {unit === "salesCount" ? (
              <Area
                dataKey="salesCount"
                type="step"
                fill="var(--color-salesCount)"
                fillOpacity={0.4}
                stroke="var(--color-salesCount)"
                stackId="a"
              />
            ) : (
              <Area
                dataKey="totalAmount"
                type="step"
                fill="var(--color-totalAmount)"
                fillOpacity={0.4}
                stroke="var(--color-totalAmount)"
                stackId="a"
              />
            )}

            <Brush
              dataKey="date"
              height={10}
              stroke={theme === "dark" ? "#888" : "#888"}
              fill="hsl(var(--background2))"
              tickFormatter={() => ""}
              travellerWidth={10}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
