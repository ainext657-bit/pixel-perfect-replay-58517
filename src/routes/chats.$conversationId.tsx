import { createFileRoute } from "@tanstack/react-router";
import { ChatsPage } from "@/features/hangouts/chats";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/chats/$conversationId")({
  head: () =>
    pageHead(
      "Conversation",
      "A familiar face, a new story, and your next conversation on HANGOUTS.",
    ),
  component: Page,
});
function Page() {
  const { conversationId } = Route.useParams();
  return <ChatsPage conversationId={conversationId} />;
}
