import { Button } from "@/components/ui/button";
import { CircleCheck } from "lucide-react";
import { Badge } from "./ui/badge";
import { useTranslation } from "react-i18next";

type PlansProps = {
    firstName: string;
    lastName: string;
    email: string;
    id: number;
};

export default function PlansUpdate({ firstName, lastName, email, id }: PlansProps) {
    const generateUrl = (baseUrl: string) => {
        const url = new URL(baseUrl);
        if (firstName && lastName) url.searchParams.set("name", `${firstName} ${lastName}`);
        if (email) url.searchParams.set("email", email);
        return url.toString();
    };

    const { t } = useTranslation()


    const plans = [
        {
            name: "Plano Mensal",
            oldPrice: t('plansUpdate.oldPrice'),
            price: t('plansUpdate.price'),
            percentDiscount: "35% OFF",
            discountMessage: t("plansUpdate.saveMonth"),
            during: "01",
            period: t("plansUpdate.month"),
            features: [
                t("plansUpdate.productAmazonBr"),
                t("plansUpdate.ai-assistant"),
                t("plansUpdate.viewDataAll"),
                t("plansUpdate.monthlySales"),
                t("plansUpdate.viewHistoric"),
                t("plansUpdate.fifteenAlerts"),
                t("plansUpdate.calculatorComplete"),
            ],
            url: "https://pay.assiny.com.br/Rf6DDc/node/xEixfc",
            best: false,
        },
        {
            name: "Plano Semestral",
            oldPrice: t("plansUpdate.oldPrice2"),
            price: t("plansUpdate.price2"),
            percentDiscount: "40% OFF",
            discountMessage: t("plansUpdate.saveMonth2"),
            during: "06",
            period: t("plansUpdate.months"),
            features: [
                t("plansUpdate.productAmazonBr"),
                t("plansUpdate.ai-assistant"),
                t("plansUpdate.viewDataAll"),
                t("plansUpdate.monthlySales"),
                t("plansUpdate.viewHistoric"),
                t("plansUpdate.twentyAlerts"),
                t("plansUpdate.calculatorComplete"),
            ],
            url: "https://pay.assiny.com.br/sPtJlM/node/yrBftw",
            best: true,
        },
        {
            name: "Plano Anual",
            oldPrice: t("plansUpdate.oldPrice3"),
            price: t("plansUpdate.price3"),
            percentDiscount: "47% OFF",
            discountMessage: t("plansUpdate.saveMonth3"),
            during: "12",
            period: t("plansUpdate.months"),
            features: [
                t("plansUpdate.productAmazonBr"),
                t("plansUpdate.ai-assistant"),
                t("plansUpdate.viewDataAll"),
                t("plansUpdate.monthlySales"),
                t("plansUpdate.viewHistoric"),
                t("plansUpdate.twentyFiveAlerts"),
                t("plansUpdate.calculatorComplete"),
            ],
            url: "https://pay.assiny.com.br/hjMnrj/node/pLoyQG",
            best: false,
        },
    ];

    return (
        <div className="flex flex-col md:flex-row md:gap-8 gap-4 w-full overflow-visible justify-center ">
            {plans.map((plan, index) => {

                const isCurrentPlan =
                    ((id === 1 || id === 4 || id === 5) && plan.name.toLowerCase().includes("plano mensal")) ||
                    ((id === 2 || id === 6 || id === 8) && plan.name.toLowerCase().includes("plano trimestral")) ||
                    ((id === 3 || id === 7 || id === 9) && plan.name.toLowerCase().includes("plano anual"));
                const isLowerPlan =
                    ((id === 3 || id === 7 || id === 9) && !plan.name.toLowerCase().includes("plano anual")) ||
                    ((id === 2 || id === 6 || id === 8) && plan.name.toLowerCase().includes("plano mensal"));

                return (
                    <div
                        key={index}
                        className={`w-full hover:opacity-100 opacity-90 max-w-[380px] md:max-w-[320px] rounded-xl 
        bg-gray-100 dark:bg-neutral-950 border hover:shadow-md flex flex-col justify-between gap-4 p-6 min-h-[400px] 
        ${plan.best ? "border-foreground/60" : "border-foreground/30"}`}
                    >
                        <div className="flex flex-col gap-4">
                            <div className="flex justify-between">
                                <h1 className="font-semibold text-start text-xl text-font-1 dark:text-gray-200 leading-none">
                                    {plan.name}
                                </h1>
                                {plan.best && (
                                    <p className="bg-foreground/5 border border-foreground/30 text-foreground p-1 text-xs rounded-full flex items-center font-semibold">
                                        {t("plansUpdate.recomended")}
                                    </p>
                                )}
                            </div>
                            <div className="flex m-0 items-center gap-2">
                                <p className="text-foreground/70 line-through">{plan.oldPrice}</p>
                                <Badge
                                    variant="default"
                                    className="w-94 bg-white flex justify-center border-foreground/10 text-black"
                                >
                                    {plan.percentDiscount}
                                </Badge>
                            </div>

                            <div
                                className={`flex items-center gap-1 ${plan.best &&
                                    "text-foreground"}`}
                            >
                                <p className="font-bold text-lg">
                                    {plan.name === "Plano Anual"
                                        ? "12x"
                                        : plan.name === "Plano Semestral"
                                            ? "6x"
                                            : ""}
                                </p>
                                <p className="font-bold text-6xl text-foreground">{plan.price}</p>
                                <span className="flex flex-col">
                                    <p className="m-0 p-0 leading-none font-bold text-[20px] text-foreground">
                                        {plan.during}
                                    </p>
                                    <p className="m-0 p-0 leading-none font-bold text-[11px] text-foreground">
                                        {plan.period}
                                    </p>
                                </span>
                            </div>
                            <div className="p-0">
                                <p className="font-light text-sm text-foreground/80">
                                    {plan.name === "Plano Anual"
                                        ? "Ou R$1.068 à vista"
                                        : plan.name === "Plano Semestral"
                                            ? "Ou R$582 à vista"
                                            : ""}
                                </p>
                            </div>
                        </div>

                        <ul className="flex flex-col justify-start">
                            {plan.features.map((text, index) => (
                                <li
                                    key={index}
                                    className="flex items-center leading-none text-sm mt-2 mb-2 text-foreground"
                                >
                                    <CircleCheck className="h-4 w-4 text-foreground mr-2" />
                                    <span>{text}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="flex flex-col gap-4">
                            <a href={!isCurrentPlan && !isLowerPlan ? generateUrl(plan.url) : undefined}>
                                <Button
                                    disabled={isCurrentPlan || isLowerPlan}
                                    className={`w-full ${isCurrentPlan || isLowerPlan
                                        ? "bg-white text-gray-700 dark:bg-neutral-800 dark:text-gray-200 rounded-full border border-foreground/30"
                                        : "bg-gradient-to-r from-[#000000] to-[#424242] dark:from-[#FFFFFF] dark:to-[#afafaf] text-background hover:bg-foreground/90 rounded-full"}`}
                                >
                                    {isCurrentPlan
                                        ? t("plansUpdate.currentPlan")
                                        : isLowerPlan
                                            ? t("plansUpdate.purchasedBenef")
                                            : t("plansUpdate.purchasedNow")
                                    }
                                </Button>
                            </a>
                            <p className="flex justify-center underline text-xs text-foreground/50">
                                {t("plansUpdate.exclusiveOffer")}
                            </p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
