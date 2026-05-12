import { useOnlineStatus } from '../hooks/useOnlineStatus';

export default function Header() {
  const isOnline = useOnlineStatus();
  return (
    <header className="bg-black/40 backdrop-blur-md p-4 flex justify-between items-center">
      <h1 className="text-3xl text-salsa-yellow drop-shadow-lg">Parchar Quest Cali</h1>
      <div className={`px-3 py-1 rounded-full text-sm font-bold ${isOnline ? 'bg-green-400 text-green-900' : 'bg-red-400 text-red-900'}`}>
        {isOnline ? 'Online' : 'Offline (datos locales)'}
      </div>
    </header>
  );
}