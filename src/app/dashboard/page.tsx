import {
	SidebarInset,
	SidebarProvider,
} from "@/components/ui/sidebar";
import AppSidebar from "@/components/dashboard/dashboard-sidebar";

import { fetchVideos } from "./actions/fetch-videos";
import DashboardClient from "./dashboard-client";

export default async function DashboardPage() {
	const videos = await fetchVideos({ refetchFromApi: false });
	
	return (
		<SidebarProvider>
			<AppSidebar />
			<SidebarInset>
				<DashboardClient initialVideos={videos} />
			</SidebarInset>
		</SidebarProvider>
	);
}
