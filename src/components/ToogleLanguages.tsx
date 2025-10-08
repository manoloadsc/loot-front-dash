import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import en from "../../public/images/us.svg";
import pt from "../../public/images/br.svg";
import es from "../../public/images/es.svg";

const LanguageToggle: React.FC = () => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState(
    localStorage.getItem("i18nextLng") || "pt"
  );

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("i18nextLng", lng);
    setLanguage(lng);
  };

  return (
    <Popover>
      <PopoverTrigger>
        <Button size="icon" className="bg-inherit">
          <img
            src={language === "pt" ? pt : language === "es" ? es : en}
            alt=""
            className="w-6 h-6 rounded-[50%]"
          />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 rounded-md border border-neutral-200 dark:border-neutral-700">
        <div className="flex flex-col">
          <button
            className="text-sm mx-1 mt-1 select-none items-center rounded-md py-2 px-3"
            onClick={() => changeLanguage("pt")}
          >
            Português
          </button>
          <button
            className="text-sm mx-1 select-none items-center rounded-md py-2 px-3"
            onClick={() => changeLanguage("en")}
          >
            English
          </button>
          <button
            className="text-sm mx-1 mb-1 select-none items-center rounded-md py-2 px-3"
            onClick={() => changeLanguage("es")}
          >
            Español
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default LanguageToggle;
