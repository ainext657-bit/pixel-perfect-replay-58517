import { createFileRoute } from "@tanstack/react-router";
import { DiscoverPage } from "@/features/hangouts/discover";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Discover",
      "Meet your people, explore shared interests, and discover a place to belong.",
    ),
  component: Page,
});
function Page() {
  return <DiscoverPage />;
}
