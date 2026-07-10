import { FaStar } from "react-icons/fa";

export default function ReviewCard({ review }) {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg">

      <div className="mb-4 flex text-yellow-400">
        {Array.from({ length: review.rating }).map((_, index) => (
          <FaStar key={index} />
        ))}
      </div>

      <p className="leading-8 text-gray-600">
        "{review.review}"
      </p>

      <div className="mt-8">
        <h4 className="font-bold">{review.name}</h4>

        <p className="text-sm text-gray-500">
          {review.location}
        </p>
      </div>

    </div>
  );
}
