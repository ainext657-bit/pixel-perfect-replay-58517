import { createFileRoute } from "@tanstack/react-router";
import { ProfilePage } from "@/features/hangouts/profile";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/profile")({
  head: () =>
    pageHead("Your profile", "Your HANGOUTS identity, interests, connections, and avatar."),
  component: Page,
});
function Page() {
  return <ProfilePage />;
}
