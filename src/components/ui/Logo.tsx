import { Link } from "react-router";
import logo from "../../assets/logos/pullstickers-logo-violet.png";

export default function Logo() {
  return (
    <Link to="/" className="flex shrink-0 items-center">
      <img
        src={logo}
        alt="PullStickers"
        className="h-9 sm:h-10 md:h-12 lg:h-14 xl:h-16 w-auto object-contain"
      />
    </Link>
  );
}