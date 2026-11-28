import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Users, LogOut, UserPlus, ArrowLeft, Check, Send, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { rooms, people } from "./data";
import { Avatar, PageHeading, SearchField } from "./shared";
import { useHangouts } from "./state";
export function RoomCard({
  room,
  compact = false,
}: {
  room: (typeof rooms)[number];
  compact?: boolean;
}) {
  return (
    <article className="room-card">
      <Link to="/hangouts/$roomId" params={{ roomId: room.id }} className="room-image">
        <img src={room.image} alt={room.name} width={768} height={512} loading="lazy" />
        <span className="presence is-online">
          <i />
          {room.count} hanging out
        </span>
      </Link>
      <div className="room-details">
        <h3>{room.name}</h3>
        <p>{room.description}</p>
        <div className="room-bottom">
          <div className="tags">
            {room.tags.slice(0, compact ? 1 : 2).map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <Button asChild variant={compact ? "ghost" : "secondary"} size="sm">
            <Link to="/hangouts/$roomId" params={{ roomId: room.id }}>
              Join room <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
export function HangoutsPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All rooms");
  const visible = rooms.filter(
    (r) =>
      `${r.name} ${r.description} ${r.tags.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (filter === "All rooms" ||
        (filter === "Popular" && r.count >= 12) ||
        (filter === "Cozy vibes" && ["cafe", "lounge"].includes(r.id))),
  );
  return (
    <>
      <PageHeading
        eyebrow="THERE’S A SEAT FOR YOU"
        title="Find your happy place."
        description="Drop in. Get comfortable. Stay a little longer."
      />
      <div className="discovery-controls">
        <SearchField value={query} onChange={setQuery} placeholder="Find a room or a vibe…" />
      </div>
      <div className="filters">
        {["All rooms", "Popular", "Cozy vibes"].map((f) => (
          <Button
            key={f}
            variant="ghost"
            className={`filter-button ${filter === f ? "selected" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </Button>
        ))}
        <span className="filter-trailing">
          <i className="status-dot" /> {rooms.reduce((s, r) => s + r.count, 0)} hanging out right
          now
        </span>
      </div>
      {visible.length ? (
        <div className="room-grid">
          {visible.map((r) => (
            <RoomCard key={r.id} room={r} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <Users />
          <h3>No rooms found</h3>
          <p>Try another search.</p>
        </div>
      )}
    </>
  );
}
export function RoomPage({ roomId }: { roomId: string }) {
  const room = rooms.find((r) => r.id === roomId);
  const { messages, sendMessage, friends, avatar, profile } = useHangouts();
  const [text, setText] = useState("");
  const [invite, setInvite] = useState(false);
  const [invited, setInvited] = useState<string[]>([]);
  const [emoji, setEmoji] = useState(false);
  if (!room)
    return (
      <div className="empty-state">
        <h3>This room isn’t here</h3>
        <Button asChild variant="link">
          <Link to="/hangouts">Browse rooms</Link>
        </Button>
      </div>
    );
  const key = `room-${room.id}`;
  return (
    <div className="room-page">
      <div className="room-page-top">
        <div className="room-title">
          <h1>{room.name}</h1>
          <p>
            <i className="status-dot" /> {room.count + 1} people hanging out · Public room
          </p>
        </div>
        <div className="room-page-actions">
          <Button variant="outline" onClick={() => setInvite(true)}>
            <UserPlus /> Invite friends
          </Button>
          <Button asChild variant="secondary">
            <Link to="/hangouts">
              <LogOut /> Leave
            </Link>
          </Button>
        </div>
      </div>
      <div className="immersive-room">
        <img src={room.image} alt={`Inside ${room.name}`} width={1536} height={1024} />
        <div className="room-nameplates">
          {people.slice(0, 3).map((p) => (
            <span key={p.id}>
              <Avatar src={p.avatar} name={p.name} size="small" />
              {p.name}
              <i className="status-dot" />
            </span>
          ))}
          <span>
            <Avatar src={avatar} name={profile.name} size="small" />
            {profile.name} (you)
          </span>
        </div>
      </div>
      <div className="room-chat-layout">
        <section className="chat-panel">
          <div className="chat-header">
            <Users />
            <div>
              <h2>Room conversation</h2>
              <p>You joined {room.name}. Make yourself at home.</p>
            </div>
          </div>
          <div className="chat-body">
            {(messages[key] ?? []).map((m) => (
              <div className={`message ${m.from === "You" ? "mine" : ""}`} key={m.id}>
                <div className="message-name">{m.from}</div>
                <div className="message-bubble">{m.text}</div>
                <time>{m.time}</time>
              </div>
            ))}
          </div>
          {emoji && (
            <div className="reactions px-4">
              {["💜", "✨", "🔥", "👋", "😂"].map((e) => (
                <Button
                  key={e}
                  variant="ghost"
                  size="icon"
                  onClick={() => {
                    sendMessage(key, e);
                    setEmoji(false);
                  }}
                >
                  {e}
                </Button>
              ))}
            </div>
          )}
          <form
            className="chat-compose"
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(key, text);
              setText("");
            }}
          >
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Emoji reactions"
              onClick={() => setEmoji(!emoji)}
            >
              <Smile />
            </Button>
            <input
              aria-label="Message the room"
              placeholder="Say something…"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <Button size="icon" aria-label="Send room message" disabled={!text.trim()}>
              <Send />
            </Button>
          </form>
        </section>
        <aside className="room-members">
          <h3>
            IN THE ROOM <span className="text-muted-foreground">{room.count + 1}</span>
          </h3>
          {people.slice(0, 4).map((p) => (
            <Link key={p.id} to="/profile/$userId" params={{ userId: p.id }} className="member-row">
              <Avatar src={p.avatar} name={p.name} size="small" />
              {p.name}
              <i className="status-dot" />
            </Link>
          ))}
          <div className="member-row">
            <Avatar src={avatar} name={profile.name} size="small" />
            {profile.name} (you)
            <i className="status-dot" />
          </div>
          <div className="reactions">
            {["💜", "✨", "👋"].map((e) => (
              <Button key={e} variant="secondary" size="icon" onClick={() => sendMessage(key, e)}>
                {e}
              </Button>
            ))}
          </div>
          <p className="text-muted-foreground text-xs leading-relaxed">
            Good vibes only. Be kind and make room for everyone.
          </p>
        </aside>
      </div>
      <Dialog open={invite} onOpenChange={setInvite}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Better together</DialogTitle>
            <DialogDescription>
              Invite someone to join you in {room.name}. Invitations are simulated in this
              prototype.
            </DialogDescription>
          </DialogHeader>
          {people
            .filter((p) => friends.length === 0 || friends.includes(p.id))
            .map((p) => (
              <div className="invite-list" key={p.id}>
                <span>
                  <Avatar src={p.avatar} name={p.name} size="small" />
                  {p.name}
                </span>
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={invited.includes(p.id)}
                  onClick={() => setInvited([...invited, p.id])}
                >
                  {invited.includes(p.id) ? <Check /> : <UserPlus />}
                  {invited.includes(p.id) ? "Invited" : "Invite"}
                </Button>
              </div>
            ))}
        </DialogContent>
      </Dialog>
    </div>
  );
}
