import { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Map from './components/Map';
import ChallengeList from './components/ChallengeList';
import BadgeInventory from './components/BadgeInventory';
import LevelUpAnimation from './components/LevelUpAnimation';
import { loadUserState, saveUserState } from './utils/storage';
import { getCurrentRank, getProgressToNextRank, getXpForChallengeType } from './utils/xpEngine';
import { syncToServer } from './utils/syncManager';
import { useOnlineStatus } from './hooks/useOnlineStatus';

export default function App() {
  const [userState, setUserState] = useState(loadUserState);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [previousRank, setPreviousRank] = useState(null);
  const isOnline = useOnlineStatus();

  // Sincronizar al volver a estar online
  useEffect(() => {
    if (isOnline) {
      syncToServer(userState).catch(() => {});
    }
  }, [isOnline, userState]);

  // Persistir cambios en localStorage
  useEffect(() => {
    saveUserState(userState);
  }, [userState]);

  const completeChallenge = useCallback((challenge) => {
    if (userState.completedChallenges.includes(challenge.id)) return;

    const xpGained = getXpForChallengeType(challenge.type);
    const newXp = userState.xp + xpGained;
    const oldRank = getCurrentRank(userState.xp);
    const newRank = getCurrentRank(newXp);

    // Desbloquear insignia si es primera vez que completa un tipo
    const newBadges = [...userState.badges];
    if (!newBadges.includes(challenge.type)) {
      newBadges.push(challenge.type);
    }

    setUserState(prev => ({
      xp: newXp,
      completedChallenges: [...prev.completedChallenges, challenge.id],
      badges: newBadges,
    }));

    if (oldRank.name !== newRank.name) {
      setPreviousRank(oldRank);
      setShowLevelUp(true);
      setTimeout(() => setShowLevelUp(false), 3000);
    }
  }, [userState]);

  const currentRank = getCurrentRank(userState.xp);
  const progress = getProgressToNextRank(userState.xp);

  return (
    <div className="min-h-screen text-white font-display">
      <Header />
      <LevelUpAnimation
        show={showLevelUp}
        previous={previousRank}
        current={currentRank}
      />
      <main className="max-w-4xl mx-auto p-4 space-y-8">
        <Dashboard xp={userState.xp} rank={currentRank} progress={progress} />
        <Map />
        <ChallengeList
          completed={userState.completedChallenges}
          onComplete={completeChallenge}
          userLocation
        />
        <BadgeInventory badges={userState.badges} />
      </main>
    </div>
  );
}