import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const NotFoundPage = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
    <p className="text-sm uppercase tracking-widest text-slate-500">404</p>
    <h1 className="mt-2 text-3xl font-semibold">Page not found</h1>
    <p className="mt-3 max-w-md text-sm text-slate-500">The page you requested does not exist or has moved.</p>
    <Link to="/" className="mt-6">
      <Button>Back to home</Button>
    </Link>
  </div>
);
