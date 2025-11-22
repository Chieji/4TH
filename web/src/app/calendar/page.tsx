"use client";
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin, { DateSelectArg, EventDropArg } from '@fullcalendar/interaction';
import { useEffect, useMemo, useState } from 'react';
import { getMe, listPosts, ScheduledPost, updatePost } from '../../lib/api';

export default function CalendarPage() {
  const [me, setMe] = useState<any>(null);
  const [posts, setPosts] = useState<ScheduledPost[]>([]);

  useEffect(() => {
    getMe().then(async (user) => {
      setMe(user);
      if (user) {
        const data = await listPosts(user.id);
        setPosts(data);
      }
    });
  }, []);

  const events = useMemo(
    () =>
      posts.map((p) => ({
        id: p.id,
        title: `${p.platform}: ${p.contentText.substring(0, 30)}${p.contentText.length > 30 ? '…' : ''}`,
        start: p.scheduledFor,
        allDay: false,
      })),
    [posts]
  );

  async function handleEventDrop(arg: EventDropArg) {
    const id = arg.event.id;
    const start = arg.event.start;
    if (!start) return;
    const iso = start.toISOString();
    const updated = await updatePost(id, { scheduledFor: iso as any });
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, scheduledFor: updated.scheduledFor } : p)));
  }

  if (!me) {
    return (
      <main className="p-6">
        <p>Please login on the home page.</p>
      </main>
    );
  }

  return (
    <main className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Content Calendar</h2>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        editable
        droppable
        events={events}
        eventDrop={handleEventDrop}
        height="auto"
      />
    </main>
  );
}
