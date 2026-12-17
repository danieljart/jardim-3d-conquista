import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#060608] text-white flex flex-col items-center justify-center px-6 text-center">
      <span className="text-xs font-bold uppercase tracking-[0.26em] text-primary mb-3">
        404
      </span>
      <h1 className="font-heading text-4xl sm:text-6xl font-black uppercase tracking-tight mb-4">
        Page Not Found
      </h1>
      <p className="text-sm text-zinc-400 max-w-md mb-8">
        The page you requested does not exist. Explore Daniel Jardim AI commercials on the main page.
      </p>
      <Link
        to="/"
        className="bg-white text-[#060608] hover:bg-primary px-7 py-3.5 text-xs font-black uppercase tracking-[0.18em] transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
