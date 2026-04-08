import { requireSubscriptionAccess } from '@/lib/payments/subscription';
import { SettingsShell } from './settings-shell';

export default async function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  await requireSubscriptionAccess();

  return <SettingsShell>{children}</SettingsShell>;
}
