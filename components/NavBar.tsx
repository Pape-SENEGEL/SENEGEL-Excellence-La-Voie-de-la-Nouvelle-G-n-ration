
import React, { useContext } from 'react';
import { Module } from '../types';
import { UserContext } from '../contexts/UserContext';

interface NavBarProps {
  activeModule: Module;
  setActiveModule: (module: Module) => void;
  t: (key: string) => string;
}

const NavItem: React.FC<{
    isActive: boolean;
    onClick: () => void;
    icon: string;
    label: string;
}> = ({ isActive, onClick, icon, label }) => {
    return (
        <button
            onClick={onClick}
            className={`flex-shrink-0 w-20 flex flex-col items-center justify-center p-2 text-center transition-all duration-300 rounded-lg ${
                isActive
                    ? 'bg-senegal-yellow text-primary scale-105 shadow-md'
                    : 'bg-white/80 text-text-light hover:bg-white'
            }`}
        >
            <span className="text-2xl mb-1">{icon}</span>
            <span className="text-xs font-semibold leading-tight whitespace-normal">{label}</span>
        </button>
    );
};

export const NavBar: React.FC<NavBarProps> = ({ activeModule, setActiveModule, t }) => {
  const { visibleModules } = useContext(UserContext);

  const modules: { id: Module; icon: string; labelKey: string }[] = [
    { id: 'dashboard', icon: '👤', labelKey: 'modules.dashboard' },
    { id: 'transparency', icon: '🔍', labelKey: 'modules.transparency' },
    { id: 'competence', icon: '🛠️', labelKey: 'modules.competence' },
    { id: 'citizenship', icon: '🏛️', labelKey: 'modules.citizenship' },
    { id: 'conviction', icon: '📜', labelKey: 'modules.conviction' },
    { id: 'formation', icon: '🎭', labelKey: 'modules.formation' },
    { id: 'civic_education', icon: '🏫', labelKey: 'modules.civic_education' },
    { id: 'fruits', icon: '🏆', labelKey: 'modules.fruits' },
    { id: 'assessment', icon: '📊', labelKey: 'modules.assessment' },
    { id: 'manifesto', icon: '📖', labelKey: 'modules.manifesto' },
    { id: 'lseg', icon: '🏅', labelKey: 'modules.lseg' },
    { id: 'coya', icon: '✨', labelKey: 'modules.coya' },
    { id: 'vep', icon: '💖', labelKey: 'modules.vep' },
  ];

  const visibleModuleList = modules.filter(m => visibleModules.has(m.id));


  return (
    <nav className="sticky top-[76px] md:top-[80px] z-10 bg-background/80 backdrop-blur-sm p-2 shadow-md">
      <div className="container mx-auto">
        <div className="flex justify-start md:justify-around items-stretch space-x-2 overflow-x-auto whitespace-nowrap pb-2 md:pb-0">
          {visibleModuleList.map(({ id, icon, labelKey }) => (
            <NavItem
                key={id}
                isActive={activeModule === id}
                onClick={() => setActiveModule(id)}
                icon={icon}
                label={t(labelKey)}
            />
          ))}
        </div>
      </div>
    </nav>
  );
};