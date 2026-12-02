import { SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function ExploreTitle() {
  const navigate = useNavigate()
  const HandelNavigate = () =>{
    navigate('/add-project')
  }
  return (
    <div className="mb-7 flex items-center justify-between">
      <div className="flex items-center gap-2">
      <div>
        <h1 className="text-[30px] font-semibold tracking-[-0.7px] text-zinc-900">
          Explore
        </h1>
      </div>

      <button className="flex size-8 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-600 transition hover:bg-zinc-50 hover:shadow-sm">
        <SlidersHorizontal size={15} />
      </button>
      </div>
      <button onClick={HandelNavigate} className="px-3 py-2 rounded-2xl bg-[#a3c94a] text-white shadow-sm shadow-green-400">
        + Post a project
      </button>
    </div>
  );
}