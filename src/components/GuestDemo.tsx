import { useState } from 'react';

export function GuestDemo({ onExit }: { onExit: () => void }) {
  const [role] = useState('Assassin');
  const [level] = useState(5);
  const [xp] = useState(2350);

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-gradient-ember">HunterAscend (Guest Mode)</h1>
          <button onClick={onExit} className="btn-secondary">Exit Guest Mode</button>
        </div>

        <div className="panel-dark p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-2">Demo Character</h2>
          <p className="text-[#9AA3AD] mb-4">Explore the UI with sample data. Sign in to save progress.</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-[#0F1113] rounded-lg p-4 text-center">
              <div className="text-sm text-[#9AA3AD]">Role</div>
              <div className="text-xl font-bold">{role}</div>
            </div>
            <div className="bg-[#0F1113] rounded-lg p-4 text-center">
              <div className="text-sm text-[#9AA3AD]">Level</div>
              <div className="text-xl font-bold">{level}</div>
            </div>
            <div className="bg-[#0F1113] rounded-lg p-4 text-center">
              <div className="text-sm text-[#9AA3AD]">XP</div>
              <div className="text-xl font-bold">{xp}</div>
            </div>
          </div>
        </div>

        <div className="panel-dark p-6">
          <h3 className="text-xl font-semibold mb-3">What you can do in Guest Mode</h3>
          <ul className="list-disc list-inside text-[#9AA3AD] space-y-2">
            <li>Browse the interface and features</li>
            <li>Preview skill tree and workout logging UI</li>
            <li>Learn how the onboarding flow works</li>
          </ul>
          <p className="text-xs text-[#9AA3AD] mt-4">Note: Data is not saved in guest mode. Sign in to enable syncing and progress tracking.</p>
        </div>
      </div>
    </div>
  );
}
