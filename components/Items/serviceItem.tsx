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
        className="group block h-full rounded-xl border border-gray-200 bg-white p-5 transition hover:border-blue-500 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500">
           {title}
            <p className="mt-3 text-sm text-gray-500">
                  <span className="text-yellow-400 text-lg">★</span>
                {votes}
            </p>
        </Link>
        </div>
    )
}