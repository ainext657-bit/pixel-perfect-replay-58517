import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, MessageCircle, Sparkles, Pencil, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Avatar, FriendButton, PageHeading } from "./shared";
import { avatarImages, people } from "./data";
import { useHangouts } from "./state";
import lounge from "@/assets/lounge.jpg";
export function ProfilePage({ userId }: { userId?: string }) {
  const { profile, setProfile, avatar, friends } = useHangouts();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);
  const other = people.find((p) => p.id === userId);
  if (userId && !other)
    return (
      <div className="empty-state">
        <h3>Person not found</h3>
        <Button asChild variant="link">
          <Link to="/">Back to discover</Link>
        </Button>
      </div>
    );
  const name = other?.name ?? profile.name;
  return (
    <div className="profile-layout">
      <Link to="/" className="back-link">
        <ArrowLeft /> Back to discover
      </Link>
      <div className="profile-banner">
        <img src={lounge} alt="City skyline from the lounge" width={1536} height={1024} />
      </div>
      <div className="profile-top">
        <Avatar
          src={other?.avatar ?? avatar}
          name={name}
          size="large"
          online={other?.online ?? true}
        />
        <div className="profile-actions">
          {other ? (
            <>
              <FriendButton person={other} />
              <Button asChild>
                <Link to="/chats/$conversationId" params={{ conversationId: other.id }}>
                  <MessageCircle /> Message
                </Link>
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                onClick={() => {
                  setDraft(profile);
                  setEditing(true);
                }}
              >
                <Pencil /> Edit profile
              </Button>
              <Button asChild>
                <Link to="/avatar-studio">
                  <Sparkles /> Avatar studio
                </Link>
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="profile-body">
        <h1>{name}</h1>
        <p className="handle">
          @{other?.handle ?? "alex.world"} <span>·</span>
          <i className="status-dot" />
          {other?.online === false ? "Away" : "Online now"}
        </p>
        <p className="bio">{other?.bio ?? profile.bio}</p>
        <div className="profile-stat-row">
          <div>
            <strong>{other ? 32 : friends.length}</strong>
            <span>{other ? "Connections" : "Friend requests"}</span>
          </div>
          <div>
            <strong>{other ? 12 : 4}</strong>
            <span>Hangouts</span>
          </div>
          <div>
            <strong>{other ? 4 : 3}</strong>
            <span>Shared interests</span>
          </div>
        </div>
        <h2>A few things I’m into</h2>
        <div className="tags">
          {(other?.interests ?? profile.interests).map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
        {(other?.discord ?? (!other ? profile.discord : "")) && (
          <>
            <h2>Find me on Discord</h2>
            <p className="text-muted-foreground text-sm">{other?.discord ?? profile.discord}</p>
          </>
        )}
        <h2>My kind of hangout</h2>
        <p className="text-muted-foreground text-sm leading-relaxed">
          A cozy room, a good playlist, and people who make you feel at home.
        </p>
        <Button asChild variant="link" className="mt-3 px-0">
          <Link to="/hangouts">
            Let’s hang out <MessageCircle />
          </Link>
        </Button>
      </div>
      <Dialog open={editing} onOpenChange={setEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Make it yours</DialogTitle>
            <DialogDescription>A little introduction to your world.</DialogDescription>
          </DialogHeader>
          <form
            className="form-grid"
            onSubmit={(e) => {
              e.preventDefault();
              setProfile(draft);
              setEditing(false);
            }}
          >
            <label className="form-field full">
              Display name
              <input
                required
                maxLength={30}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              />
            </label>
            <label className="form-field full">
              Bio
              <textarea
                maxLength={180}
                value={draft.bio}
                onChange={(e) => setDraft({ ...draft, bio: e.target.value })}
              />
            </label>
            <label className="form-field full">
              Interests (comma separated)
              <input
                value={draft.interests.join(", ")}
                onChange={(e) =>
                  setDraft({ ...draft, interests: e.target.value.split(",").map((i) => i.trim()) })
                }
              />
            </label>
            <label className="form-field full">
              Discord (optional, publicly shared)
              <input
                value={draft.discord}
                onChange={(e) => setDraft({ ...draft, discord: e.target.value })}
                placeholder="Only share if you want to"
              />
            </label>
            <Button type="submit" className="col-span-2">
              <Check /> Save profile
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
const presetOptions: Record<string, string[]> = {
  Face: ["Soft", "Angular", "Rounded"],
  Hair: ["Bob", "Messy", "Curly", "Long"],
  "Hair color": ["Silver", "Black", "Pink", "Brown"],
  Clothing: ["Streetwear", "Hoodie", "Casual", "Minimal"],
  Accessories: ["Silver hoops", "Necklace", "None"],
  Style: ["Realistic", "Soft render", "Cinematic"],
};
export function AvatarStudioPage() {
  const { avatar, setAvatar, presets, setPresets } = useHangouts();
  const [draft, setDraft] = useState(presets);
  const [image, setImage] = useState(avatar);
  const [saved, setSaved] = useState(false);
  const select = (category: string, value: string) => {
    setDraft((prev) => ({ ...prev, [category]: value }));
    setSaved(false);
    const index =
      category === "Hair"
        ? { Bob: 0, Messy: 1, Curly: 2, Long: 4 }[value]
        : category === "Hair color"
          ? { Silver: 0, Black: 1, Pink: 3, Brown: 2 }[value]
          : category === "Clothing"
            ? { Streetwear: 0, Hoodie: 1, Casual: 2, Minimal: 5 }[value]
            : undefined;
    if (index !== undefined) {
      const next = avatarImages[index];
      if (next) setImage(next);
    }
  };
  return (
    <>
      <PageHeading
        eyebrow="YOUR WORLD. YOUR LOOK."
        title="A little more you."
        description="Find your look. Make an entrance."
      />
      <div className="studio-layout">
        <div className="studio-preview">
          <img src={image} alt="Live avatar preview" width={512} height={512} />
          <div className="studio-preview-caption">
            <strong>Your avatar, your energy.</strong>
            <p>{Object.values(draft).join(" · ")}</p>
          </div>
        </div>
        <div className="studio-settings">
          <h2>Start with a face</h2>
          <div className="face-options">
            {avatarImages.map((src, i) => (
              <Button
                variant="ghost"
                key={src}
                aria-label={`Avatar preset ${i + 1}`}
                className={image === src ? "selected" : ""}
                onClick={() => {
                  setImage(src);
                  setSaved(false);
                }}
              >
                <img src={src} alt={`Preset ${i + 1}`} width={512} height={512} loading="lazy" />
              </Button>
            ))}
          </div>
          {Object.entries(presetOptions).map(([category, options]) => (
            <div className="preset-section" key={category}>
              <h3>{category}</h3>
              <div className="preset-options">
                {options.map((option) => (
                  <Button
                    variant="outline"
                    size="sm"
                    className={draft[category] === option ? "selected" : ""}
                    key={option}
                    onClick={() => select(category, option)}
                  >
                    {option}
                  </Button>
                ))}
              </div>
            </div>
          ))}
          <Button
            className="w-full mt-3"
            onClick={() => {
              setAvatar(image);
              setPresets(draft);
              setSaved(true);
            }}
          >
            <Check /> Save avatar
          </Button>
          {saved && (
            <div className="saved-notice">
              <Check /> Your new look is ready.
            </div>
          )}
          <p className="text-muted-foreground text-xs mt-4 leading-relaxed">
            Preset preview · face, accessories, and style choices are saved as preferences for the
            future 3D studio.
          </p>
        </div>
      </div>
    </>
  );
}
