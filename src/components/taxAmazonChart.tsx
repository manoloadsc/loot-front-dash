import { Label, Pie, PieChart } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { formatCurrencyBRL } from "@/utils/formatNumber";

import { OrderByLogistic } from "@/contexts/DashboardContext";

export interface DonnetChartProps {
  commission: number;
  storageFee: number;
  installment: number;
  taxLogistic: OrderByLogistic[]
}

const chartConfig = {
  visitors: { label: "Gastos" },
  Frete: { label: "Frete", color: "hsl(160, 90%, 50%)" },
  Adicionais: { label: "Outros", color: "hsl(280, 90%, 60%)" },
  Comissão: { label: "Comissão", color: "hsl(10, 100%, 40%)" },
  Armazenamento: { label: "Armazenamento", color: "hsl(30, 100%, 40%)" },
  Parcelamento: { label: "Parcelamento", color: "hsl(190, 100%, 40%)" },
  Envio: { label: "Frete", color: "hsl(160, 90%, 50%)" },
} satisfies ChartConfig;

export function TaxAmazonChart({
  commission,
  storageFee,
  installment,
  taxLogistic,
}: DonnetChartProps) {
  const baseChartData = [
    { category: "Comissão", value: commission, fill: "#F5691B" },
    { category: "Armazenamento", value: storageFee, fill: "#F58A13" },
    { category: "Parcelamento", value: installment, fill: "#F5431B" },
  ];

  const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7f50", "#00c49f", "#ff69b4", "#6495ed"];

  const logisticChartData = taxLogistic.map((item, index) => ({
    category: `Logística (${item.fulfillmentChannel === "AFN" ? "FBA" : "FBM"})`,
    value: item.logisticCost,
    fill: colors[index % colors.length],
  }));

  const chartData = [...baseChartData, ...logisticChartData];

  const total = chartData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square h-[70%]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="value"
          nameKey="category"
          innerRadius={50}
          outerRadius={90}
          strokeWidth={10}
        >
          <Label
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x={viewBox.cx}
                      y={viewBox.cy}
                      className="fill-foreground text-md font-bold"
                    >
                      {formatCurrencyBRL(total)}
                    </tspan>
                    <tspan
                      x={viewBox.cx}
                      y={(viewBox.cy || 0) + 24}
                      className="fill-muted-foreground"
                    >
                      Gastos
                    </tspan>
                  </text>
                );
              }
            }}
          />
        </Pie>
      </PieChart>
    </ChartContainer>
  );
}
