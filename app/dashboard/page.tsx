import DashboardContent from "@/features/dashboard/components/DashboardContent";
import RecentlyViewed from "@/features/dashboard/components/RecentlyViewed";
import { Suspense } from "react";

    
export default async function Dashboard() {

  return (
    <div className="space-y-2">
      <section className="space-y-2">
        <div className="bg-blue-950 px-6 py-20 text-center text-white">
  <h1 className="text-4xl md:text-5xl font-bold">
    Explore Our Services
  </h1>

  <p className="mx-auto mt-5 max-w-2xl text-lg text-blue-100">
    Discover a wide range of services and find the perfect
    option for your needs. Browse, compare, and reserve
    your preferred service with ease.
  </p>
        </div>
            <Suspense fallback={<p>Loading...</p>}>
                <DashboardContent />
            </Suspense>
            <div>
                <Suspense fallback={<p>Loading...</p>}>
                    <RecentlyViewed />
                </Suspense>
            </div>
      </section>
    </div>
  );
}
