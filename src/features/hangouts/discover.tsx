import { Link } from "@tanstack/react-router";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  SlidersHorizontal,
  Sparkles,
  Users,
  Radio,
  Compass,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, PageHeading, SearchField, UserCard } from "./shared";
import { filterPeople, people, rooms } from "./data";
import { RoomCard } from "./rooms";
import lounge from "@/assets/lounge.jpg";
export function DiscoverPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("For you");
  const [interest, setInterest] = useState("All interests");
  const visible = filterPeople(query, filter, interest);
  return (
    <>
      <PageHeading
        eyebrow="GOOD PEOPLE. GREAT CONNECTIONS."
        title="Find your kind of people."
        description="New faces, shared interests, and a place to belong."
        action={
          <Button asChild variant="outline">
            <Link to="/avatar-studio">
              <Sparkles /> Your avatar <ArrowUpRight />
            </Link>
          </Button>
        }
      />
      <section className="hero">
        <img
          src={lounge}
          alt="Friends hanging out in a city-view virtual lounge"
          width={1536}
          height={1024}
        />
        <div className="hero-copy">
          <div className="live-label">
            <i /> YOUR NEXT FAVORITE PLACE
          </div>
          <h2>
            Different worlds.
            <br />
            Same wavelength.
          </h2>
          <p>Find a seat, meet your people, and let the conversation happen.</p>
          <div className="hero-actions">
            <Button asChild>
              <Link to="/hangouts">
                Explore hangouts <ArrowUpRight />
              </Link>
            </Button>
            <div className="hero-people">
              <span className="avatar-stack">
                {people.slice(0, 3).map((p) => (
                  <Avatar key={p.id} src={p.avatar} name={p.name} size="small" />
                ))}
              </span>
              1.2k people, one world
            </div>
          </div>
        </div>
        <span className="hero-corner">
          <Radio /> The Lounge · 24 hanging out
        </span>
      </section>
      <section>
        <div className="section-header">
          <h2>
            People you might vibe with <span>{visible.length} people</span>
          </h2>
          <Link to="/profile">
            Your profile <ArrowUpRight />
          </Link>
        </div>
        <div className="discovery-controls">
          <SearchField value={query} onChange={setQuery} />
          <select
            aria-label="Filter by interests"
            className="select-control"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
          >
            {["All interests", "Gaming", "Music", "Anime", "Art", "Travel", "Books"].map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
        <div className="filters">
          {["For you", "Online now", "Friendship", "Roleplay"].map((f, i) => (
            <Button
              key={f}
              variant="ghost"
              className={`filter-button ${filter === f ? "selected" : ""}`}
              onClick={() => setFilter(f)}
            >
              {i === 0 ? <Sparkles /> : i === 1 ? <Radio /> : i === 2 ? <Users /> : <Compass />}
              {f}
            </Button>
          ))}
          <span className="filter-trailing">
            <SlidersHorizontal className="inline size-3 mr-1" /> Made for your vibe
          </span>
        </div>
        {visible.length ? (
          <div className="people-grid">
            {visible.map((p) => (
              <UserCard key={p.id} person={p} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <Compass />
            <h3>No matches just yet</h3>
            <p>Try another interest or a different search.</p>
            <Button
              variant="link"
              onClick={() => {
                setQuery("");
                setFilter("For you");
                setInterest("All interests");
              }}
            >
              Reset filters
            </Button>
          </div>
        )}
      </section>
      <section className="room-strip">
        <div className="section-header">
          <h2>
            A good place to start <span>LIVE NOW</span>
          </h2>
          <Link to="/hangouts">
            All hangouts <ArrowRight />
          </Link>
        </div>
        <div className="room-grid compact">
          {rooms.slice(0, 3).map((room) => (
            <RoomCard key={room.id} room={room} compact />
          ))}
        </div>
      </section>
    </>
  );
}
