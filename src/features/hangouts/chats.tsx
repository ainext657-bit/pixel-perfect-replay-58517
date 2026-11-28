import { Link } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { MessageCircle, Sparkles, Send, Smile, ArrowLeft, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { PageHeading, Avatar, SearchField } from "./shared";
import { people, avatarImages, type Character } from "./data";
import { useHangouts } from "./state";
export function ChatsPage({ conversationId }: { conversationId?: string }) {
  const { characters, messages, sendMessage } = useHangouts();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("All");
  const [text, setText] = useState("");
  const [emoji, setEmoji] = useState(false);
  const bottom = useRef<HTMLDivElement>(null);
  const conversations = [
    ...people
      .filter((p) => messages[p.id] || p.id === conversationId)
      .map((p) => ({ id: p.id, name: p.name, avatar: p.avatar, online: p.online, ai: false })),
    ...characters.map((c) => ({
      id: c.id,
      name: c.name,
      avatar: c.avatar,
      online: true,
      ai: true,
    })),
  ];
  const active = conversations.find((c) => c.id === conversationId);
  const thread = messages[conversationId ?? ""] ?? [];
  useEffect(() => {
    bottom.current?.scrollIntoView({ block: "nearest" });
  }, [thread.length]);
  const visible = conversations.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) &&
      (tab === "All" || (tab === "People" && !c.ai) || (tab === "AI friends" && c.ai)),
  );
  const send = () => {
    if (!active || !text.trim()) return;
    const input = text;
    sendMessage(active.id, input);
    setText("");
    if (active.ai) {
      const character = characters.find((c) => c.id === active.id);
      sendMessage(
        active.id,
        character?.style.toLowerCase().includes("playful")
          ? "Okay, I like your energy! What would your perfect adventure look like? 🎮"
          : `That’s an interesting thought. Tell me a little more — I’m here to listen. ✨`,
        active.name,
      );
    }
  };
  return (
    <>
      <PageHeading
        eyebrow="KEEP THE CONNECTION GOING"
        title="Your conversations."
        description="A familiar face. A new story. Just say hey."
      />
      <div className={`inbox-layout ${conversationId ? "has-conversation" : ""}`}>
        <aside className="inbox-list">
          <SearchField value={query} onChange={setQuery} placeholder="Search conversations…" />
          <div className="inbox-tabs">
            {["All", "People", "AI friends"].map((t) => (
              <Button
                key={t}
                variant="ghost"
                className={`filter-button ${tab === t ? "selected" : ""}`}
                onClick={() => setTab(t)}
              >
                {t}
              </Button>
            ))}
          </div>
          {visible.map((c) => {
            const last = messages[c.id]?.at(-1);
            return (
              <Link
                to="/chats/$conversationId"
                params={{ conversationId: c.id }}
                key={c.id}
                className={`conversation-item ${active?.id === c.id ? "active" : ""}`}
              >
                <Avatar src={c.avatar} name={c.name} online={c.online} />
                <div className="conversation-copy">
                  <strong>
                    {c.name}
                    {c.ai && <Sparkles />}
                  </strong>
                  <p>
                    {last?.from === "You" ? "You: " : ""}
                    {last?.text ?? "Start a conversation"}
                  </p>
                </div>
                <span className="conversation-meta">{last?.time ?? "Now"}</span>
              </Link>
            );
          })}
          {!visible.length && (
            <p className="text-muted-foreground text-xs p-4">No conversations found.</p>
          )}
        </aside>
        {active ? (
          <section className="chat-panel">
            <div className="chat-header">
              <Button asChild variant="ghost" size="icon">
                <Link to="/chats" aria-label="Back to inbox">
                  <ArrowLeft />
                </Link>
              </Button>
              <Avatar src={active.avatar} name={active.name} online={active.online} />
              <div>
                <h2>
                  {active.name} {active.ai && "✦"}
                </h2>
                <p>
                  {active.ai
                    ? "AI character · Sample conversation"
                    : active.online
                      ? "Online now"
                      : "Away"}
                </p>
              </div>
              {!active.ai && (
                <Link
                  to="/profile/$userId"
                  params={{ userId: active.id }}
                  aria-label={`View ${active.name}'s profile`}
                >
                  <MessageCircle />
                </Link>
              )}
            </div>
            <div className="chat-body">
              <div className="chat-date">TODAY · A LITTLE CONNECTION GOES A LONG WAY</div>
              {thread.map((m) => (
                <div key={m.id} className={`message ${m.from === "You" ? "mine" : ""}`}>
                  <div className="message-name">{m.from}</div>
                  <div className="message-bubble">{m.text}</div>
                  <time>{m.time}</time>
                </div>
              ))}
              <div ref={bottom} />
            </div>
            {emoji && (
              <div className="reactions px-4">
                {["💜", "✨", "👋", "😂", "🎮"].map((e) => (
                  <Button
                    key={e}
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setText(text + e);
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
                send();
              }}
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Choose emoji"
                onClick={() => setEmoji(!emoji)}
              >
                <Smile />
              </Button>
              <input
                aria-label="Message"
                placeholder={`Message ${active.name}…`}
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <Button size="icon" aria-label="Send message" disabled={!text.trim()}>
                <Send />
              </Button>
            </form>
            <div className="mock-notice">
              {active.ai
                ? "AI responses are illustrative samples, not generated by a live model."
                : "Prototype conversation · Messages stay in this session."}
            </div>
          </section>
        ) : conversationId ? (
          <div className="inbox-placeholder">
            <h2>Conversation not found</h2>
            <Button asChild variant="link">
              <Link to="/chats">Back to inbox</Link>
            </Button>
          </div>
        ) : (
          <div className="inbox-placeholder">
            <MessageCircle />
            <h2>Good conversations start here.</h2>
            <p>Pick a friend and see where the conversation goes.</p>
            <Button asChild variant="outline">
              <Link to="/">
                Meet someone new <Plus />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
const blankCharacter = {
  name: "",
  personality: "",
  background: "",
  interests: "",
  style: "Warm & thoughtful",
  scenario: "",
};
export function AICharactersPage() {
  const { characters, addCharacter } = useHangouts();
  const [create, setCreate] = useState(false);
  const [draft, setDraft] = useState(blankCharacter);
  const [avatar, setAvatar] = useState(avatarImages[4] ?? "");
  const [created, setCreated] = useState("");
  return (
    <>
      <PageHeading
        eyebrow="A LITTLE IMAGINATION. ENDLESS CONNECTIONS."
        title="Meet your next character."
        description="A companion, a co-op partner, a whole new story."
        action={
          <Button onClick={() => setCreate(true)}>
            <Plus /> Create character
          </Button>
        }
      />
      <div className="character-grid">
        {characters.map((c) => (
          <article className="character-card" key={c.id}>
            <img
              src={c.avatar}
              alt={`${c.name}'s character portrait`}
              width={512}
              height={512}
              loading="lazy"
            />
            <div className="character-card-body">
              <h2>
                {c.name}
                <Sparkles />
              </h2>
              <p>{c.background}</p>
              <div className="tags">
                {c.interests
                  .split(",")
                  .slice(0, 3)
                  .map((i) => (
                    <span key={i}>{i.trim()}</span>
                  ))}
              </div>
              <Button asChild variant="secondary">
                <Link to="/chats/$conversationId" params={{ conversationId: c.id }}>
                  <MessageCircle /> Chat with {c.name}
                </Link>
              </Button>
            </div>
          </article>
        ))}
        <div className="create-character-tile">
          <Sparkles />
          <h3>Someone only you could imagine.</h3>
          <p>Give your next story a personality.</p>
          <Button variant="outline" onClick={() => setCreate(true)}>
            <Plus /> Create a character
          </Button>
        </div>
      </div>
      {created && (
        <div className="saved-notice mt-5">
          <Check /> {created} is ready to meet you.
        </div>
      )}
      <Dialog open={create} onOpenChange={setCreate}>
        <DialogContent className="max-h-[88dvh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Bring a character to life</DialogTitle>
            <DialogDescription>
              Give them a name, a little history, and a world to explore.
            </DialogDescription>
          </DialogHeader>
          <form
            className="form-grid"
            onSubmit={(e) => {
              e.preventDefault();
              const c: Character = { ...draft, id: `ai-${crypto.randomUUID()}`, avatar };
              addCharacter(c);
              setCreated(c.name);
              setDraft(blankCharacter);
              setCreate(false);
            }}
          >
            <div className="form-field full">
              Character avatar
              <div className="face-options">
                {avatarImages.map((src, i) => (
                  <Button
                    type="button"
                    variant="ghost"
                    key={src}
                    className={avatar === src ? "selected" : ""}
                    aria-label={`Character avatar ${i + 1}`}
                    onClick={() => setAvatar(src)}
                  >
                    <img
                      src={src}
                      alt={`Character preset ${i + 1}`}
                      width={512}
                      height={512}
                      loading="lazy"
                    />
                  </Button>
                ))}
              </div>
            </div>
            <label className="form-field">
              Character name
              <input
                required
                maxLength={30}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g. Atlas"
              />
            </label>
            <label className="form-field">
              Communication style
              <select
                value={draft.style}
                onChange={(e) => setDraft({ ...draft, style: e.target.value })}
              >
                {[
                  "Warm & thoughtful",
                  "Playful & casual",
                  "Mysterious & poetic",
                  "Direct & honest",
                ].map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="form-field full">
              Personality
              <input
                required
                value={draft.personality}
                onChange={(e) => setDraft({ ...draft, personality: e.target.value })}
                placeholder="Curious, witty, quietly adventurous…"
              />
            </label>
            <label className="form-field full">
              Background
              <textarea
                value={draft.background}
                onChange={(e) => setDraft({ ...draft, background: e.target.value })}
                placeholder="What’s their story?"
              />
            </label>
            <label className="form-field full">
              Interests
              <input
                value={draft.interests}
                onChange={(e) => setDraft({ ...draft, interests: e.target.value })}
                placeholder="Music, space, old movies…"
              />
            </label>
            <label className="form-field full">
              Scenario
              <textarea
                value={draft.scenario}
                onChange={(e) => setDraft({ ...draft, scenario: e.target.value })}
                placeholder="Where does your story begin?"
              />
            </label>
            <Button type="submit" className="col-span-2">
              <Sparkles /> Create character
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
