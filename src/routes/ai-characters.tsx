import { createFileRoute } from "@tanstack/react-router";
import { AICharactersPage } from "@/features/hangouts/chats";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/ai-characters")({
  head: () =>
    pageHead(
      "AI characters",
      "Meet imaginative companions and create your own AI character stories.",
    ),
  component: Page,
});
function Page() {
  return <AICharactersPage />;
}
