import { FaStar, FaRegStar } from "react-icons/fa";

interface StarRatingProps {
  rating: number; // Valor de 0 a 5
  maxStars?: number; // Número máximo de estrelas (padrão: 5)
}

export const StarRating: React.FC<StarRatingProps> = ({ rating, maxStars = 5 }) => {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxStars }, (_, index) => (
        <span key={index}>
          {index < rating ? (
            <FaStar className="text-yellow-500 w-4 h-4" /> // Estrela preenchida
          ) : (
            <FaRegStar className="text-gray-400" /> // Estrela vazia
          )}
        </span>
      ))}
    </div>
  );
};