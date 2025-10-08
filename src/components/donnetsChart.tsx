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
  additionalCost: number;
  adCost: number;
  commission: number;
  productCosts: number;
  storageFee: number;
  shipping: number;
  installment: number;
  taxLogistic: OrderByLogistic[]
  tax: number
}

const chartConfig = {
  visitors: { label: "Gastos" },
  Amazon: { label: "Amazon", color: "red" },
  Frete: { label: "Frete", color: "hsl(160, 90%, 50%)" },
  Adicionais: { label: "Outros", color: "hsl(280, 90%, 60%)" },
  Anúncios: { label: "Ads", color: "hsl(10, 100%, 40%)" },
  Comissão: { label: "Comissão", color: "hsl(10, 100%, 40%)" },
  Armazenamento: { label: "Armazenamento", color: "hsl(30, 100%, 40%)" },
  Parcelamento: { label: "Parcelamento", color: "hsl(190, 100%, 40%)" },
  CustodeProdutos: { label: "Custos de Produtos", color: "hsl(190, 100%, 40%)" },
  Envio: { label: "Frete", color: "hsl(160, 90%, 50%)" },
} satisfies ChartConfig;

export function DonnetsChart({
  adCost,
  additionalCost,
  commission,
  storageFee,
  shipping,
  installment,
  taxLogistic,
  productCosts,
  tax
}: DonnetChartProps) {
  const baseChartData = [
    { category: "Adicionais", value: additionalCost, fill: "#F5691B" },
    { category: "Anúncios", value: adCost, fill: "#F5C71B" },
    { category: "Armazenamento", value: storageFee, fill: "#F58A13" },
    { category: "Comissão", value: commission, fill: "#F5AD1B" },
    { category: "Envio", value: shipping, fill: "#CCAA4B" },
    { category: "Parcelamento", value: installment, fill: "#F5431B" },
    { category: "Custos de Produtos", value: productCosts, fill: "#B08B1A" },
    { category: "Impostos", value: tax, fill: "#F59064" }
  ];

  const colors = ["#FCC026", "#D17C37"];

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
      className="mx-auto aspect-square h-48"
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
