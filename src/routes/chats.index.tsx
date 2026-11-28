import { createFileRoute } from "@tanstack/react-router";
import { ChatsPage } from "@/features/hangouts/chats";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/chats/")({
  head: () =>
    pageHead("Chats", "Keep the connection going with friends and AI characters on HANGOUTS."),
  component: Page,
});
function Page() {
  return <ChatsPage />;
}
