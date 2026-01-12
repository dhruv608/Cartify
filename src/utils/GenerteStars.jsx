import React from 'react'
import { FaRegStar, FaStarHalfAlt, FaStar } from "react-icons/fa";

function GenerateStars({ rating }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const stars = [];

  // full stars
  for (let i = 0; i < fullStars; i++) {
    stars.push(<FaStar key={`full-${i}`} />);
  }

  // half star
  if (hasHalfStar) {
    stars.push(<FaStarHalfAlt key="half" />);
  }

  // empty stars
  for (let i = 0; i < emptyStars; i++) {
    stars.push(<FaRegStar key={`empty-${i}`} />);
  }

  return <div className="flex gap-1 text-yellow-500">{stars}</div>;
}

export default GenerateStars;
