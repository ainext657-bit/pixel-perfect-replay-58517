import { createFileRoute } from "@tanstack/react-router";
import { HangoutsPage } from "@/features/hangouts/rooms";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/hangouts/")({
  head: () =>
    pageHead("Hangouts", "Find a seat in cozy cafés, city rooftops, and late-night lounges."),
  component: Page,
});
function Page() {
  return <HangoutsPage />;
}
