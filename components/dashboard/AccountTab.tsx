'use client';

import ProfilePictureCard from './account/ProfilePictureCard';
import DisplayNameCard from './account/DisplayNameCard';
import PasswordCard from './account/PasswordCard';
import SessionsCard from './account/SessionsCard';

export default function AccountTab({ user }: { user: any }) {
  if (!user) return null;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-8 pt-6 pb-10">
      <div className="flex flex-col gap-6 w-full">

        <h2 className="text-2xl font-bold text-text-900">Moje Konto</h2>

        <ProfilePictureCard currentPfpBase64={user.pfp_base64} />
        <DisplayNameCard currentName={user.displayed_name} />

        <h2 className="text-2xl font-bold text-text-900 mt-6">Bezpieczeństwo i Hasło</h2>

        <PasswordCard username={user.id} />

        <SessionsCard />

      </div>
    </div>
  );
}
