import DashboardContent from "@/features/dashboard/components/DashboardContent";
import RecentlyViewed from "@/features/dashboard/components/RecentlyViewed";
import { Suspense } from "react";

    
export default async function Dashboard() {

  return (
    <div className="space-y-2">
      <section className="space-y-2">
          <h1 className="text-center text-3xl font-semibold text-zinc-600 sm:text-3xl">
            Choose the service you need by one click
          </h1>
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
