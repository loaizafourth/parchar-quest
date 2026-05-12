import challenges from '../data/challenges.json';
import ChallengeCard from './ChallengeCard';

export default function ChallengeList({ completed, onComplete }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl text-salsa-yellow">Retos Activos</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {challenges.map(ch => (
          <ChallengeCard
            key={ch.id}
            challenge={ch}
            done={completed.includes(ch.id)}
            onComplete={() => onComplete(ch)}
          />
        ))}
      </div>
    </section>
  );
}