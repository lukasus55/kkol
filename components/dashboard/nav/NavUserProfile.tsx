'use client';

import Link from 'next/link';
import { Shield, LogOut } from 'lucide-react';
import { ActionMenu } from '../../ui/ActionMenu';
import { useUser } from '../UserProvider';

interface NavUserProfileProps {
  user: any;
  isAdminMode: boolean;
  onLogout: () => void;
}

export function NavUserProfile({ user, onLogout }: NavUserProfileProps) {
  const { isAdminMode, toggleAdminMode } = useUser();
  const isAdmin = user?.role === 'admin';

  const getRoleInfo = (role: string) => {
    const roles: Record<string, { name: string }> = {
      player: { name: 'Gracz' },
      organizer: { name: 'Organizator' },
      admin: { name: 'Administrator' },
    };
    return roles[role] || { name: 'Nieznany' };
  };

  const pfpSrc = user?.pfp_base64
    ? `data:image/webp;base64,${user.pfp_base64}`
    : '/img/default_pfp.webp';

  return (
    <div className="hidden md:flex h-full">
      <div className="grid p-4 w-full bg-bg-300 h-24 grid-cols-[auto_1fr_auto] grid-rows-1 gap-x-4 items-center">
        <div className="flex justify-center items-center">
          <img src={pfpSrc} id="player_pfp" alt="Profilowe" className="w-12 h-12 rounded-full object-cover" />
        </div>

        <div className="flex flex-wrap items-center min-w-0">
          <Link href={`/player?id=${user?.id}`} id="player_link" className="min-w-0 block">
            <div className="details_container">
              <h3 className="text-lg font-normal text-text-900 truncate">
                {user?.displayed_name}
              </h3>
              <div className="role_container">
                <h5 className="text-sm text-text-700">
                  <div className={`role_badge role_badge-${user?.role}`}>
                    {getRoleInfo(user?.role).name}
                  </div>
                </h5>
              </div>
            </div>
          </Link>
        </div>

        <div className="flex items-center h-full">
          <ActionMenu
            ariaLabel="Opcje konta"
            preferredVertical="top"
            preferredHorizontal="left"
            items={[
              {
                id: 'admin-mode',
                label: isAdminMode ? 'Wyłącz tryb administratora' : 'Włącz tryb administratora',
                icon: <Shield className={`w-4 h-4 ${isAdminMode ? 'text-amber-400' : 'text-text-500'}`} />,
                onClick: toggleAdminMode,
                hidden: !isAdmin,
              },
              {
                id: 'logout',
                label: 'Wyloguj się',
                icon: <LogOut className="w-4 h-4" />,
                variant: 'danger',
                dividerBefore: isAdmin,
                onClick: onLogout,
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
