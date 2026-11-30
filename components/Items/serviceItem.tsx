"use client"

import Link from "next/link";
type ServiceItemProps = {
  url: any;
  title: string;
  votes: number;
};
export default function ServiceItem({url, title, votes}: ServiceItemProps) {
    return(
        <div>
        <Link href={url}
        className="group block h-full rounded-xl border border-gray-200 bg-white p-5 font-semibold text-blue-950 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-md focus:outline-none">
           {title}
            <p className="mt-3 text-sm text-gray-500">
                  <span className="text-yellow-400 text-lg">★</span>
                {votes}
            </p>
        </Link>
        </div>
    )
}