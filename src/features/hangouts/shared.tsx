import { Link, useLocation } from "@tanstack/react-router";
import {
  Compass,
  MessageCircle,
  Sofa,
  Sparkles,
  UserRound,
  Bell,
  ArrowUpRight,
  Headphones,
  Check,
  UserPlus,
  Search,
  X,
  CircleHelp,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useHangouts } from "./state";
import { people, type Person } from "./data";
export const navItems = [
  { to: "/", label: "Discover", icon: Compass },
  { to: "/chats", label: "Chats", icon: MessageCircle },
  { to: "/hangouts", label: "Hangouts", icon: Sofa },
  { to: "/ai-characters", label: "AI Characters", icon: Sparkles },
  { to: "/profile", label: "Profile", icon: UserRound },
] as const;
export function AppShell({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { avatar, profile } = useHangouts();
  const [notifications, setNotifications] = useState(false);
  const [help, setHelp] = useState(false);
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand">
          <span className="brand-symbol">
            <Sofa />
          </span>
          HANGOUTS<span className="brand-dot">•</span>
        </Link>
        <div className="sidebar-label">YOUR LITTLE CORNER OF THE INTERNET</div>
        <nav className="desktop-nav">
          {navItems.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`nav-item ${(to === "/" ? pathname === "/" : pathname.startsWith(to)) ? "active" : ""}`}
            >
              <Icon />
              <span>{label}</span>
              {label === "Chats" && <span className="nav-count">3</span>}
              {label === "AI Characters" && <span className="tiny-label">BETA</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="studio-promo">
            <Sparkles />
            <h3>A little more you.</h3>
            <p>Your world starts with your avatar.</p>
            <Button asChild variant="secondary">
              <Link to="/avatar-studio">
                Open avatar studio <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <Button variant="ghost" onClick={() => setHelp(true)} className="help-button">
            <CircleHelp /> Help & community
          </Button>
          <Link to="/profile" className="self-link">
            <Avatar src={avatar} name={profile.name} size="small" />
            <span>
              <strong>{profile.name}</strong>
              <small>
                <i className="status-dot" /> Feeling social
              </small>
            </span>
            <ArrowUpRight />
          </Link>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <Link to="/" className="mobile-brand">
            HANGOUTS<span>•</span>
          </Link>
          <div className="breadcrumb">
            <span>YOUR WORLD</span>
            <i>/</i>
            {navItems.find((n) => (n.to === "/" ? pathname === "/" : pathname.startsWith(n.to)))
              ?.label ?? "Avatar studio"}
          </div>
          <div className="topbar-actions">
            <span className="online-community">
              <i className="status-dot" /> 1,248 online
            </span>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Notifications"
              onClick={() => setNotifications(true)}
              className="notification-button"
            >
              <Bell />
              <i />
            </Button>
            <Link to="/profile" aria-label="Your profile">
              <Avatar src={avatar} name={profile.name} size="small" />
            </Link>
          </div>
        </header>
        <main className="page-content">{children}</main>
        <footer className="desktop-footer">
          <span>A space to be yourself.</span>
          <span>
            Made for real connections <span className="text-primary">✦</span>
          </span>
        </footer>
      </div>
      <nav className="mobile-nav">
        {navItems.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            className={(to === "/" ? pathname === "/" : pathname.startsWith(to)) ? "active" : ""}
          >
            <Icon />
            <span>{label === "AI Characters" ? "AI Friends" : label}</span>
          </Link>
        ))}
      </nav>
      <Dialog open={notifications} onOpenChange={setNotifications}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>You’re in good company</DialogTitle>
            <DialogDescription>Your latest community updates.</DialogDescription>
          </DialogHeader>
          <div className="notification-entry">
            <Avatar src={people[0]?.avatar ?? avatar} name="Luna" size="small" />
            <div>
              <strong>Luna sent you a message</strong>
              <p>Hey! Your music taste is immaculate ✨</p>
              <Button asChild variant="link">
                <Link
                  to="/chats/$conversationId"
                  params={{ conversationId: "luna" }}
                  onClick={() => setNotifications(false)}
                >
                  Open conversation
                </Link>
              </Button>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">Golden Hour Rooftop is trending tonight.</p>
        </DialogContent>
      </Dialog>
      <Dialog open={help} onOpenChange={setHelp}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>A space for everyone</DialogTitle>
            <DialogDescription>
              Be kind. Respect boundaries. Never share someone else’s private information.
            </DialogDescription>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            This is a prototype community. Conversations and friend requests stay in this session;
            AI replies are samples, not live AI.
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
}
export function Avatar({
  src,
  name,
  size = "medium",
  online = false,
}: {
  src: string;
  name: string;
  size?: "small" | "medium" | "large";
  online?: boolean;
}) {
  return (
    <span className={`avatar avatar-${size}`}>
      <img src={src} alt={`${name}'s avatar`} width={512} height={512} loading="lazy" />
      {online && <i className="status-dot" />}
    </span>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">
          <span /> {eyebrow}
        </div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}
export function SearchField({
  value,
  onChange,
  placeholder = "Search people, interests, or a vibe…",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="search-field">
      <Search />
      <input
        aria-label={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <Button variant="ghost" size="icon" onClick={() => onChange("")} aria-label="Clear search">
          <X />
        </Button>
      )}
    </div>
  );
}
export function FriendButton({ person, compact = false }: { person: Person; compact?: boolean }) {
  const { friends, addFriend } = useHangouts();
  const added = friends.includes(person.id);
  return (
    <Button
      variant={added ? "secondary" : "outline"}
      size={compact ? "icon" : "default"}
      onClick={() => addFriend(person.id)}
      aria-label={
        added ? `Friend request sent to ${person.name}` : `Add ${person.name} as a friend`
      }
    >
      <>
        {added ? <Check /> : <UserPlus />}
        {!compact && (added ? "Request sent" : "Add friend")}
      </>
    </Button>
  );
}
export function UserCard({ person }: { person: Person }) {
  return (
    <article className="person-card">
      <Link to="/profile/$userId" params={{ userId: person.id }} className="person-image">
        <img
          src={person.avatar}
          alt={`${person.name}'s avatar`}
          width={512}
          height={512}
          loading="lazy"
        />
        <span className={`presence ${person.online ? "is-online" : ""}`}>
          <i />
          {person.online ? "Online now" : "Away"}
        </span>
        <span className="person-image-arrow">
          <ArrowUpRight />
        </span>
      </Link>
      <div className="person-info">
        <div className="person-name">
          <Link to="/profile/$userId" params={{ userId: person.id }}>
            <h3>{person.name}</h3>
          </Link>
          <span>@{person.handle}</span>
        </div>
        <p>{person.bio}</p>
        <div className="tags">
          {person.interests.map((t) => (
            <span key={t}>
              {t === "Music" && <Headphones />}
              {t}
            </span>
          ))}
        </div>
        <div className="person-card-footer">
          <span>
            <span className="mutual-dots">✦</span>{" "}
            {person.id === "luna" ? 4 : person.id === "kai" ? 3 : 2} mutual interests
          </span>
          <FriendButton person={person} compact />
        </div>
      </div>
    </article>
  );
}
