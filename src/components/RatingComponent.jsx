import { useState } from "react";
import Star from "./Star";

const containerStyle = {
  display: "flex",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "1rem",
  maxWidth: "100%",
};

const RatingComponent = ({
  maxStars = 5,
  size = 48,
  color = "#fcc419",
  onRating,
  defaultRating = 0,
}) => {
  const [tempRating, setTempRating] = useState(0);
  const [rating, setRating] = useState(defaultRating);

  const textStyle = {
    color,
    fontSize: `${size / 1.5}px`,
  };

  const handleRating = (rate) => {
    setRating(rate);
    onRating(rate);
  };

  return (
    <div style={containerStyle}>
      <div>
        {Array.from({ length: maxStars }, (_, i) => (
          <Star
            key={i}
            full={tempRating ? tempRating >= i + 1 : rating >= i + 1 && i + 1}
            size={size}
            color={color}
            onHoverIn={() => setTempRating(i + 1)}
            onHoverOut={() => setTempRating(0)}
            onRating={() => handleRating(i + 1)}
          />
        ))}
      </div>
      <p style={textStyle}>{tempRating || rating || ""}</p>
    </div>
  );
};

export default RatingComponent;
