"use client"

import { Service } from "@/services/dashboardservice";
import ServiceItem from "../Items/serviceItem"
import RateButton from "../ui/rate-btn"

type ServiceListProps = {
  list: Service[];
};
export default function ServiceList({ list }: ServiceListProps) {
    return(
            <ul className="space-y-3 mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
              {list.slice(0, 9).map((service: any) => (
                <li key={service.id}>
                  <ServiceItem url={`/servicepost/${service.id}`} title={service.title} votes={service.rating}/>
                  {/* <RateButton votes={service.rating} voteId={service.id}/> */}
                </li>
              ))}
            </ul>
    )
}