import {
  MapPin,
  Star,
  BriefcaseBusiness,
  BadgeCheck,
  Send,
} from "lucide-react";

import { me } from "../services/authService";
import { useEffect, useState } from "react";
export default function ProfileHero({ freelancer }) {
   const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
   useEffect(() => {
    const getUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }
      try {
        const userData = await me();
        setUser(userData);
        
      } catch (error) {
        console.error("Get User Error:", error.response?.data || error.message);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, []);
  const curentuser = user?.id === Number(freelancer.user_id)
  return (
    <section className="relative shadow-sm shadow-gary-800 overflow-hidden rounded-2xl border border-violet-100">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-10 -top-20 size-72 rounded-full bg-violet-200/30 blur-3xl" />

      <div className="relative flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">

        {/* Profile Information */}
        <div className="flex items-center gap-4">

          {/* Avatar */}
          <div
            className={`flex size-20 shrink-0 items-center justify-center rounded-full border-4 border-white text-xl font-semibold shadow-sm sm:size-24 ${
              freelancer.avatarColor || "bg-violet-100 text-violet-700"
            }`}
          >
            {freelancer.initials}
          </div>

          {/* Info */}
          <div className="min-w-0">

            <div className="flex flex-wrap items-center gap-1.5">
              <h1 className="text-xl font-bold tracking-tight text-zinc-900 sm:text-2xl">
                {freelancer.name}
              </h1>

              <BadgeCheck
                size={18}
                className="text-blue-500"
              />
            </div>

            <p className="mt-1 text-sm font-medium text-zinc-600">
              {freelancer.title}
            </p>

            {/* Details */}
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-zinc-500">

              <div className="flex items-center gap-1">
                <Star
                  size={13}
                  className="fill-amber-400 text-amber-400"
                />

                <span className="font-semibold text-zinc-800">
                  {freelancer.rating }
                </span>

                <span>
                  ({freelancer.reviews || '20'} reviews)
                </span> 
              </div>

              <span className="hidden text-zinc-300 sm:block">|</span>

              <div className="flex items-center gap-1">
                <MapPin size={13} className="text-blue-500" />
                {freelancer.location || 'Morocco'}
              </div>

              <span className="hidden text-zinc-300 sm:block">|</span>

              <div className="flex items-center gap-1">
                <BriefcaseBusiness
                  size={13}
                  className="text-orange-500"
                />
                {freelancer.experience}
              </div>

            </div>

            <p className="mt-3 max-w-xl text-xs leading-5 text-zinc-500">
              {freelancer.shortDescription ||
                "Building modern digital solutions with creativity and passion."}
            </p>

          </div>
        </div>

        {/* Contact */}
        {curentuser && (
           <button
          className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#a3c94a] px-5 py-2.5 text-sm font-medium text-white shadow-sm shadow-violet-200 transition"
        >
          <Send size={15} />
          Update profile
        </button>
        )}
      </div>
    </section>
  );
}