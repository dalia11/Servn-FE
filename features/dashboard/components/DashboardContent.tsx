import Link from "next/link";
import { getDashboardServices } from "@/services/dashboardservice";
import RateButton from "@/components/ui/rate-btn";
import ServiceList from "@/components/layout/serviceList";

export default async function DashboardContent() {
  const servicesCleaning = await getDashboardServices();

  return (
    <div>
    <section className="py-8">
    <h1 className="font-semibold text-xl"> Cleaning Service </h1>
      <ServiceList list={servicesCleaning}/>
    </section>
    <section>
    <h1 className="font-semibold text-xl"> Plumbing service </h1>
      <ServiceList list={servicesCleaning}/>
    </section>
    </div>

  );
}