import { createFileRoute } from "@tanstack/react-router";
import { AvatarStudioPage } from "@/features/hangouts/profile";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/avatar-studio")({
  head: () =>
    pageHead("Avatar studio", "Create a look that feels like you with HANGOUTS avatar presets."),
  component: Page,
});
function Page() {
  return <AvatarStudioPage />;
}
