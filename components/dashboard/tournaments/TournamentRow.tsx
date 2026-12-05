import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CheckCircle2, MinusCircle, ArrowUpRight, Edit, CalendarDays, LogOut } from 'lucide-react';
import { TournamentEditorModal } from './TournamentEditorModal';
import { TournamentEventsModal } from './TournamentEventsModal';
import { ConfirmationPopup } from '../../ui/ConfirmationPopup';
import { useToast } from '../../ui/ToastProvider';
import { TierBadge } from '../../ui/TierBadge';
import { ActionMenu } from '../../ui/ActionMenu';

interface TournamentRowProps {
  tournament: any;
  userRole: string;
  canManage?: boolean;
  onRefresh: () => void;
}

export function TournamentRow({ tournament, userRole, canManage, onRefresh }: TournamentRowProps) {
  const router = useRouter();
  const [editorOpen, setEditorOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const [leaveConfirmOpen, setLeaveConfirmOpen] = useState(false);

  const { addToast } = useToast();

  const isFinished = tournament.finished;
  const name = tournament.displayed_name;
  const hasPage = Boolean(tournament.page_exists && tournament.page_url);
  const pageUrl = tournament.page_url;

  const canEdit = canManage !== undefined ? canManage : (userRole === 'owner' || userRole === 'manager' || userRole === 'admin');
  const canLeave = userRole !== 'owner';

  const handleRowClick = () => {
    if (hasPage) {
      router.push(`/${pageUrl}`);
    }
  };

  const confirmLeave = async () => {
    try {
      const res = await fetch('/api/tournament_leave', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tournamentId: tournament.id }),
      });
      if (res.ok) {
        addToast({ type: 'success', message: `Pomyślnie opuszczono turniej ${name}.` });
        onRefresh();
      } else {
        const data = await res.json();
        addToast({ type: 'error', message: data.error || 'Wystąpił błąd przy opuszczaniu turnieju.' });
      }
    } catch (e) {
      addToast({ type: 'error', message: 'Błąd połączenia z serwerem.' });
    }
    setLeaveConfirmOpen(false);
  };

  return (
    <>
      <div
        onClick={handleRowClick}
        className={`flex items-center justify-between bg-bg-200 rounded-md min-h-[76px] px-4 py-3.5 sm:px-5 sm:py-4 gap-4 transition-colors relative ${
          hasPage ? 'hover:bg-bg-300 cursor-pointer group' : ''
        }`}
      >
        <div className="flex items-center gap-3.5 min-w-0">
          {/* Status Icon */}
          <div className="flex-shrink-0" title={isFinished ? 'Zakończony' : 'W trakcie'}>
            {isFinished ? (
              <MinusCircle className="w-5 h-5 text-text-500" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-text-900" />
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-1 min-w-0">
            <div className="min-w-0">
              {hasPage ? (
                <Link
                  href={`/${pageUrl}`}
                  onClick={(e) => e.stopPropagation()}
                  className="font-semibold text-text-900 text-sm sm:text-[15px] leading-snug transition-colors inline-flex items-center gap-1 max-w-full"
                >
                  <span className="truncate">{name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-text-500 group-hover:text-text-900 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </Link>
              ) : (
                <span className="font-semibold text-text-900 text-sm sm:text-[15px] leading-snug truncate block">
                  {name}
                </span>
              )}
            </div>
            <div>
              <TierBadge tier={tournament.details?.tier} />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
          {/* User Role */}
          <span className="text-xs text-text-500 font-medium tracking-wide uppercase">
            {userRole === 'owner' ? 'Właściciel' : userRole === 'manager' ? 'Manager' : userRole === 'admin' ? 'Administrator' : userRole}
          </span>

          <ActionMenu
            ariaLabel="Opcje turnieju"
            preferredVertical="bottom"
            preferredHorizontal="right"
            items={[
              {
                id: 'edit',
                label: 'Edytuj turniej',
                icon: <Edit className="w-4 h-4 text-text-500" />,
                onClick: () => setEditorOpen(true),
                hidden: !canEdit,
              },
              {
                id: 'events',
                label: 'Wydarzenia',
                icon: <CalendarDays className="w-4 h-4 text-text-500" />,
                onClick: () => setEventsOpen(true),
              },
              {
                id: 'leave',
                label: 'Opuść turniej',
                icon: <LogOut className="w-4 h-4" />,
                variant: 'danger',
                dividerBefore: true,
                onClick: () => setLeaveConfirmOpen(true),
                hidden: !canLeave,
              },
            ]}
          />
        </div>
      </div>

      <TournamentEditorModal
        isOpen={editorOpen}
        onClose={() => setEditorOpen(false)}
        tournament={tournament}
        userRole={userRole}
        onSuccess={onRefresh}
      />

      <TournamentEventsModal
        isOpen={eventsOpen}
        onClose={() => setEventsOpen(false)}
        tournament={tournament}
      />

      <ConfirmationPopup
        isOpen={leaveConfirmOpen}
        title="Opuszczanie turnieju"
        message={`Czy na pewno chcesz opuścić turniej ${name}?`}
        confirmText="Opuść turniej"
        confirmVariant="danger"
        onConfirm={confirmLeave}
        onClose={() => setLeaveConfirmOpen(false)}
      />
    </>
  );
}
