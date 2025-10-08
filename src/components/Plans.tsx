import { Button } from "@/components/ui/button";
import { CircleCheck } from "lucide-react";
import { Badge } from "./ui/badge";
import { useTranslation } from "react-i18next";

type PlansProps = {
  name?: string;
  email?: string;
  phone?: string;
};

export default function Plans({
  name = "",
  email = "",
  phone = "",
}: PlansProps) {
  const currentUrlParams = new URLSearchParams(window.location.search);

  const generateUrl = (baseUrl: string) => {
    const url = new URL(baseUrl);

    currentUrlParams.forEach((value, key) => {
      url.searchParams.set(key, value);
    });

    if (name) url.searchParams.set("name", name);
    if (email) url.searchParams.set("email", email);
    if (phone) url.searchParams.set("phone", phone);
    return url.toString();
  };

  const { t } = useTranslation();

  const plans = [
    {
      name: "Plano Mensal",
      oldPrice: t("plansUpdate.oldPrice"),
      price: t("plansUpdate.price"),
      percentDiscount: "30% OFF",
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
      percentDiscount: "35% OFF",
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
      percentDiscount: "40% OFF",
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
    <div className="flex flex-col md:flex-row md:gap-4 gap-4 w-full justify-center mt-2 md:mt-6">
      {plans.map((plan, index) => (
        <div
          key={index}
          className={`w-full lg:max-w-[25%] lg:min-w-[25%] hover:opacity-100 opacity-90 rounded-xl bg-gray-100 dark:bg-neutral-950 border hover:shadow-md flex flex-col justify-between p-4 ${
            plan.best ? "border-foreground/60" : "border-foreground/30"
          }`}
        >
          <div className="flex flex-col gap-4">
            <div className="flex justify-between">
              <h1 className="font-semibold text-start text-xl text-font-1 leading-none ">
                {plan.name}
              </h1>
              {plan.best && (
                <p className="bg-foreground/5 p-1 text-xs rounded-full flex items-center font-semibold text-foreground border border-foreground/30">
                  {t("plansUpdate.recomended")}
                </p>
              )}
            </div>
            <div className="flex m-0 items-center gap-2 ">
              <p className="text-foreground/70 line-through">{plan.oldPrice}</p>
              <Badge
                variant="default"
                className="w-94 bg-white text-black flex justify-center border border-"
              >
                {plan.percentDiscount}
              </Badge>
            </div>
            <div
              className={`flex items-center gap-1 ${
                plan.best && "bg-foreground bg-clip-text"
              }`}
            >
              <p className="font-bold text-lg">
                {plan.name === "Plano Anual"
                  ? "12x"
                  : plan.name === "Plano Semestral"
                  ? "6x"
                  : ""}
              </p>
              <p className="font-bold text-4xl">{plan.price}</p>
              <span className="flex flex-col">
                <p className="m-0 p-0 leading-none font-bold text-[20px]">
                  {plan.during}
                </p>
                <p className="m-0 p-0 leading-none font-bold text-[11px]">
                  {plan.period}
                </p>
              </span>
            </div>
            <div>
              <p className="font-light text-sm text-foreground/80">
                {plan.name === "Plano Anual"
                  ? "Ou R$1.788 à vista"
                  : plan.name === "Plano Semestral"
                  ? "Ou R$1.014 à vista"
                  : ""}
              </p>
            </div>
            {/* <div className="mb-2 p-0">
              <Badge
                variant="secondary"
                className="bg-transparent hover:bg-transparent border border-white animate-borderPulse text-foreground/80 hover:text-foreground"
              >
                {plan.discountMessage}
              </Badge>
            </div> */}
          </div>

          <ul className="flex flex-col justify-start">
            {plan.features.map((text, index) => (
              <li
                key={index}
                className="flex justify-start items-center leading-none text-sm mt-2 mb-2"
              >
                <CircleCheck className="h-4 w-4 text-foreground" />
                <span className="ml-2">{text}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-4">
            <a href={generateUrl(plan.url)}>
              <Button className="bg-gradient-to-r from-[#000000] to-[#424242] dark:from-[#FFFFFF] dark:to-[#afafaf] text-background hover:bg-foreground/90 rounded-full w-full">
                {t("plansUpdate.purchasedNow")}
              </Button>
            </a>
            <p className="flex justify-center underline text-xs text-foreground/50">
              {t("plansUpdate.exclusiveOffer")}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
