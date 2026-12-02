import { Mail, MapPin, Send } from "lucide-react";
import { useState } from "react";

export default function ContactCard({ freelancer }) {
  const [open , setOpen] = useState(false)
  return (
    <section className="rounded-2xl shadow-sm shadow-gary-800 border border-zinc-200 bg-white p-5">

      <h2 className="text-base font-semibold text-zinc-900">
        Contact Information
      </h2>

      <div className="mt-4 space-y-3">

        {freelancer.email && (
          <div className="flex items-center gap-2.5 text-sm text-zinc-600">
            <Mail size={15} className="shrink-0 text-violet-600" />
            <span className="break-all">{freelancer.email}</span>
          </div>
        )}

        <div className="flex items-center gap-2.5 text-sm text-zinc-600">
          <MapPin size={15} className="shrink-0 text-[#a3c94a]" />
          <span>{freelancer.location}</span>
        </div>

      </div>

      <button
        onClick={() => setOpen(!open) }
        className={`${open  ? 'bg-red-500 mt-5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-white transition' : ' mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#a3c94a] px-4 py-2.5 text-xs font-medium text-white transition'} :`}
      >
        <Send size={14} />
        {open ? 'close model' : 'Message Me'}
      </button>
      {open && 
      <div className="bg-white transform transition-scale border border-gray-100 shadow-sm shadow-gray-400 mt-5 px-3 py-2 rounded-md flex flex-col gap-3">
          <label className="text-gray-700">Message</label>
          <textarea className="px-3 pt-2 pb-10  outline-none border border-gray-300 rounded-md" type="text" placeholder="Send your message ..."/>
          <div className="flex justify-end">          
            <button className="bg-orange-500 w-[50%] py-2 rounded-xl text-white hover:bg-orange-600">
              Sende
            </button>
          </div>
        </div>
        }
    </section>
  );
}