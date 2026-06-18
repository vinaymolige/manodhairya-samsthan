"use client";

import { useMemo, useState } from "react";
import { Heart, MessageSquare, Share2, Search } from "lucide-react";
import { Card, Input, Badge, Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const feed = [
  {
    id: 1,
    title: "Morning learning session completed",
    category: "Education",
    body: "Students practiced braille reading and computer keyboard navigation with volunteer mentors.",
    likes: 24,
    comments: 4
  },
  {
    id: 2,
    title: "Health camp supported by local doctors",
    category: "Healthcare",
    body: "Doctors performed routine checkups and distributed medicine to students in the hostel.",
    likes: 18,
    comments: 2
  },
  {
    id: 3,
    title: "Recreation and music evening",
    category: "Fun activities",
    body: "A joyful evening of music, storytelling, and inclusive games created a warm community experience.",
    likes: 31,
    comments: 7
  }
];

export function ActivityFeed() {
  const [query, setQuery] = useState("");
  const [liked, setLiked] = useState<number[]>([]);
  const [limit, setLimit] = useState(2);
  const filtered = useMemo(() => feed.filter((item) => `${item.title} ${item.category} ${item.body}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const visible = filtered.slice(0, limit);

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search updates" className="pl-10" />
      </div>
      <div className="grid gap-4">
        {visible.map((item) => {
          const isLiked = liked.includes(item.id);
          return (
            <Card key={item.id} className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <Badge>{item.category}</Badge>
                  <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                </div>
                <span className="text-sm text-muted-foreground">Today</span>
              </div>
              <p className="text-sm leading-7 text-muted-foreground">{item.body}</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button type="button" variant={isLiked ? "default" : "outline"} size="sm" onClick={() => setLiked((current) => current.includes(item.id) ? current.filter((id) => id !== item.id) : [...current, item.id])}>
                  <Heart className="h-4 w-4" aria-hidden="true" /> {item.likes + (isLiked ? 1 : 0)}
                </Button>
                <Button type="button" variant="outline" size="sm"><MessageSquare className="h-4 w-4" aria-hidden="true" /> {item.comments} comments</Button>
                <Button type="button" variant="outline" size="sm"><Share2 className="h-4 w-4" aria-hidden="true" /> Share</Button>
              </div>
            </Card>
          );
        })}
      </div>
      <div className="flex items-center justify-between gap-3">
        <p className={cn("text-sm text-muted-foreground", filtered.length ? "" : "")}>{visible.length} of {filtered.length} update(s) shown.</p>
        {visible.length < filtered.length ? <Button type="button" variant="outline" size="sm" onClick={() => setLimit((value) => value + 2)}>Load more</Button> : null}
      </div>
    </div>
  );
}

