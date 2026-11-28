import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/features/hangouts/profile";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/profile_/$userId")({
  head: () =>
    pageHead("Meet someone", "Explore a community profile and start a new connection on HANGOUTS."),
  component: Page,
});
function Page() {
  const { userId } = Route.useParams();
  return <ProfilePage userId={userId} />;
}
