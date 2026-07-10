import { Link } from "react-router-dom";

export default function PrimaryButton({
  to,
  children,
}) {
  return (
    <Link
      to={to}
      className="inline-flex items-center rounded-full bg-primary px-8 py-4 text-white font-semibold transition hover:scale-105 hover:shadow-xl"
    >
      {children}
    </Link>
  );
}
