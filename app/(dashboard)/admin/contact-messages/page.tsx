import { desc } from 'drizzle-orm';
import { MessageSquare } from 'lucide-react';
import {
  AdminMutedNote,
  AdminPageHero,
  AdminSection,
} from '@/components/admin/AdminPageSection';
import { Badge } from '@/components/ui/badge';
import { requireAdmin } from '@/lib/auth/admin';
import { db } from '@/lib/db/drizzle';
import { contactMessages } from '@/lib/db/schema';

export const dynamic = 'force-dynamic';

const DATE_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
});

export default async function AdminContactMessagesPage() {
  await requireAdmin();

  const messages = await db
    .select()
    .from(contactMessages)
    .orderBy(desc(contactMessages.createdAt))
    .limit(100);

  const heading = messages.length === 1 ? '1 message' : `${messages.length} messages`;

  return (
    <div className="space-y-8">
      <AdminPageHero
        eyebrow="Contact inbox"
        title="Contact messages"
        description="Submissions from the public contact form. The newest 100 messages are shown."
        icon={<MessageSquare className="h-8 w-8" />}
        tone="blue"
      />

      <AdminSection
        title={heading}
        description="Reply directly to the sender using the email address shown on each message."
        tone="blue"
      >
        {messages.length === 0 ? (
          <AdminMutedNote>
            No contact messages have been received yet.
          </AdminMutedNote>
        ) : (
          <ul className="space-y-4">
            {messages.map((message) => (
              <li
                key={message.id}
                className="rounded-2xl border border-slate-200 bg-white p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {message.firstName} {message.lastName}
                    </p>
                    <a
                      className="text-sm text-blue-600 hover:underline"
                      href={`mailto:${message.email}`}
                    >
                      {message.email}
                    </a>
                  </div>
                  <Badge
                    variant="outline"
                    className="border-slate-200 bg-slate-50 text-slate-600"
                  >
                    {DATE_FORMATTER.format(message.createdAt)}
                  </Badge>
                </div>

                <p className="mt-3 text-sm font-medium text-slate-900">
                  {message.subject}
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
                  {message.message}
                </p>
              </li>
            ))}
          </ul>
        )}
      </AdminSection>
    </div>
  );
}
