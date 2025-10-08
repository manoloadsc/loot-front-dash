import { ArrowUpRightFromSquare } from "lucide-react";
import { StarRating } from "../GraphStar";
import SellBox from "./SellBox";
import { ProductResponseComponent } from "./Message";

export default function ProductMessage({
  products,
}: {
  products: ProductResponseComponent[];
}) {
  return (
    <>
      {products.filter(d => d.data.length !== 0)?.map((actualData) => (
        actualData.data.filter(d => d).map(({category,image,monthlySales,price,rating,subcategory,title,url}) => {
          return (
        <div className="flex gap-4 items-center bg-[#000] border border-foreground/10 p-4 rounded-lg w-full justify-between">
            <div className="flex gap-4">
            <img src={image} alt={title} className="w-16 h-16" />
            <div className="flex flex-col gap-1">
              <p className="max-w-56 text-ellipsis line-clamp-2">{title}</p>
              <ul className="flex gap-1">
                {category && <li className="inline-block text-[10px] px-4 py-1 rounded-full border border-[#a0a0a0] bg-[#0f0f0f] text-white text-center">{category}</li>}
                {subcategory &&<li className="inline-block text-[10px] px-4 py-1 rounded-full border border-[#a0a0a0] bg-[#0f0f0f] text-white text-center">{subcategory}</li>}
              </ul>
              {rating && <p className="text-[10px] text-sm flex items-center gap-2"><StarRating rating={rating} /> ({rating})</p>}
            </div>
            <div className="flex gap-4 items-center">
              {price && <SellBox
                title="Preço"
                value={Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(price)}
              />}
              {monthlySales > 0 && <SellBox title="Venda Mensal" value={Intl.NumberFormat("pt-BR", { notation: "standard" }).format(monthlySales)} />}
            </div>
            </div>

            <a href={url} target="_blank">
              <ArrowUpRightFromSquare />
            </a>
          </div>
        )})))}
    </>
);
}
