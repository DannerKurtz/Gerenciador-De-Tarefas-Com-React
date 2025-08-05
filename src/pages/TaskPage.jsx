import { ChevronLeftIcon } from "lucide-react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

export default function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4 font-bold text-center">
        <div className="flex justify-center">
          <button
            onClick={() => navigate(-1)}
            type="button"
            className="absolute left-6 top-6 text-white"
          >
            <ChevronLeftIcon />
          </button>
          <h1 className="text-4xl text-white">
            Task Details
          </h1>
        </div>
        <div className="bg-slate-200 p-6 rounded-md shadow space-y-4">
          <p>
            Title:{" "}
            <span className="font-normal">{title}</span>
          </p>
          <p>
            Description:{" "}
            <span className="font-normal">
              {description}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
