import { createFileRoute } from "@tanstack/react-router";
import { RoomPage } from "@/features/hangouts/rooms";
import { pageHead } from "@/features/hangouts/data";
export const Route = createFileRoute("/hangouts/$roomId")({
  head: () =>
    pageHead(
      "Your room",
      "Hang out with friends in an immersive social room and join the conversation.",
    ),
  component: Page,
});
function Page() {
  const { roomId } = Route.useParams();
  return <RoomPage roomId={roomId} />;
}
