import React, { useState, useEffect, useContext } from 'react';
import { Language, Leader, LearningModule, PublicRecord, SearchResult, Module, DetailView, DetailViewType, DetailViewItem, LSEGEntity, COYAOpportunity, VEPNominee, NewPublicRecord } from './types';
import { translations } from './lib/translations';
import { Header } from './components/Header';
import { NavBar } from './components/NavBar';
import { Module1_Transparency } from './components/Module1_Transparency';
import { Module2_Competence } from './components/Module2_Competence';
import { Module3_Citizenship } from './components/Module3_Citizenship';
import { Module4_Formation } from './components/Module4_Formation';
import { Module5_Conviction } from './components/Module5_Conviction';
import { Module_CivicEducation } from './components/Module_CivicEducation';
import { Module8_Fruits } from './components/Module8_Fruits';
import { Module9_Assessment } from './components/Module9_Assessment';
import { Module10_Manifesto } from './components/Module10_Manifesto';
import { Module11_LSEG } from './components/Module11_LSEG';
import { Module12_COYA } from './components/Module12_COYA';
import { Module13_VEP } from './components/Module13_VEP';
import { LeaderProfile } from './components/LeaderProfile';
import { Modal } from './components/Modal';
import { UserProfile } from './components/Dashboard';
import { GuestDashboard } from './components/GuestDashboard';
import { Login } from './components/Login';
import { UserProvider, UserContext } from './contexts/UserContext';
import { leaders, learningModules, publicRecords as initialPublicRecords } from './data/mockData';
import { Notification } from './components/Notification';
import { LearningModuleDetail } from './components/LearningModuleDetail';
import { LSEGEntityDetail } from './components/LSEGEntityDetail';
import { COYAOpportunityDetail } from './components/COYAOpportunityDetail';
import { VEPNomineeDetail } from './components/VEPNomineeDetail';
import { PublicRecordDetail } from './components/PublicRecordDetail';


const AppContent: React.FC = () => {
  const [language, setLanguage] = useState<Language>('fr');
  const [activeModule, setActiveModule] = useState<Module>('dashboard');
  const [detailView, setDetailView] = useState<DetailView | null>(null);
  const [modalContent, setModalContent] = useState<{title: string, content: React.ReactNode} | null>(null);
  const [notification, setNotification] = useState<string | null>(null);
  const [appPublicRecords, setAppPublicRecords] = useState<PublicRecord[]>(initialPublicRecords);

  // Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  const { logActivity, user, isGuest, isLoading, logout } = useContext(UserContext);

  const t = (key: string) => {
    const keys = key.split('.');
    let result: any = translations[language];
    for (const k of keys) {
      if (result === undefined) {
        console.warn(`Translation not found for key: ${key} in language: ${language}`);
        return key;
      }
      result = result[k];
    }
    if (result === undefined) {
        console.warn(`Translation not found for key: ${key} in language: ${language}`);
        return key;
    }
    return result;
  };
  
  const handleAddPublicRecord = (recordData: NewPublicRecord) => {
      const newRecord: PublicRecord = {
          id: `user-record-${Date.now()}`,
          ...recordData,
      };
      setAppPublicRecords(prev => [newRecord, ...prev]);
  };

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }

    const performSearch = (query: string) => {
        const lowerCaseQuery = query.toLowerCase();
        const results: SearchResult[] = [];

        leaders.forEach(leader => {
            if (leader.name.toLowerCase().includes(lowerCaseQuery)) {
                results.push({ type: 'leader', item: leader });
            }
        });

        learningModules.forEach(module => {
            if (module.title[language].toLowerCase().includes(lowerCaseQuery) || module.description[language].toLowerCase().includes(lowerCaseQuery)) {
                results.push({ type: 'module', item: module });
            }
        });

        appPublicRecords.forEach(record => {
            if (record.title[language].toLowerCase().includes(lowerCaseQuery) || record.content[language].toLowerCase().includes(lowerCaseQuery)) {
                results.push({ type: 'record', item: record });
            }
        });
        
        setSearchResults(results);
    };

    performSearch(searchQuery);
  }, [searchQuery, language, appPublicRecords]);
  
  useEffect(() => {
      if (user) {
          setNotification(t('notifications.welcome'));
      }
  }, [user]);

  const handleViewDetail = (type: DetailViewType, item: DetailViewItem) => {
      window.scrollTo(0, 0);
      setDetailView({ type, item });
  };
  
  const handleViewPublicRecord = (recordId: string) => {
      const record = appPublicRecords.find(r => r.id === recordId);
      if (record) {
          handleViewDetail('publicRecord', record);
      }
  }

  const handleBackFromDetail = () => {
      setDetailView(null);
  }
  
  const handleLogout = () => {
      logout();
      setActiveModule('dashboard');
      setDetailView(null);
  }

  const openModal = (title: string, content: React.ReactNode) => {
      setModalContent({title, content});
  };

  const closeModal = () => {
      setModalContent(null);
  };

  const handleSearchResultClick = (result: SearchResult) => {
      setSearchQuery('');
      setSearchResults([]);
      setIsSearchFocused(false);

      switch(result.type) {
          case 'leader':
              handleViewDetail('leader', result.item as Leader);
              break;
          case 'module':
              handleViewDetail('learningModule', result.item as LearningModule);
              break;
          case 'record':
              setActiveModule('transparency');
              break;
      }
  };

  const renderModule = () => {
    switch (activeModule) {
      case 'dashboard':
        return isGuest 
            ? <GuestDashboard t={t} setActiveModule={setActiveModule} />
            : <UserProfile t={t} currentLanguage={language} setActiveModule={setActiveModule} openModal={openModal} closeModal={closeModal} setNotification={setNotification} />;
      case 'transparency':
        return <Module1_Transparency 
                    t={t} 
                    currentLanguage={language} 
                    publicRecords={appPublicRecords}
                    onAddPublicRecord={handleAddPublicRecord}
                    openModal={openModal}
                    closeModal={closeModal}
                    setNotification={setNotification}
                    onViewProfile={(item) => handleViewDetail('leader', item)}
                />;
      case 'competence':
        return <Module2_Competence t={t} currentLanguage={language} openModal={openModal} closeModal={closeModal} onViewModuleDetail={(item) => handleViewDetail('learningModule', item)} />;
      case 'citizenship':
        return <Module3_Citizenship t={t} currentLanguage={language} onViewProfile={(item) => handleViewDetail('leader', item)} />;
      case 'conviction':
        return <Module5_Conviction t={t} currentLanguage={language} />;
      case 'formation':
        return <Module4_Formation t={t} currentLanguage={language} />;
      case 'civic_education':
        return <Module_CivicEducation t={t} currentLanguage={language} setActiveModule={setActiveModule} />;
      case 'fruits':
        return <Module8_Fruits t={t} currentLanguage={language} />;
      case 'assessment':
        return <Module9_Assessment t={t} currentLanguage={language} />;
      case 'manifesto':
        return <Module10_Manifesto t={t} currentLanguage={language} />;
      case 'lseg':
        return <Module11_LSEG t={t} currentLanguage={language} openModal={openModal} closeModal={closeModal} setActiveModule={setActiveModule} onViewDetail={(item) => handleViewDetail('lseg', item)} />;
      case 'coya':
        return <Module12_COYA t={t} currentLanguage={language} openModal={openModal} closeModal={closeModal} onViewDetail={(item) => handleViewDetail('coya', item)} />;
      case 'vep':
        return <Module13_VEP t={t} currentLanguage={language} openModal={openModal} closeModal={closeModal} onViewDetail={(item) => handleViewDetail('vep', item)} />;
      default:
        return isGuest 
            ? <GuestDashboard t={t} setActiveModule={setActiveModule} />
            : <UserProfile t={t} currentLanguage={language} setActiveModule={setActiveModule} openModal={openModal} closeModal={closeModal} setNotification={setNotification} />;
    }
  };
  
  const renderContent = () => {
      if (detailView) {
          switch (detailView.type) {
            case 'leader':
                return <LeaderProfile leader={detailView.item as Leader} onBack={handleBackFromDetail} t={t} currentLanguage={language} onViewPublicRecord={handleViewPublicRecord}/>;
            case 'learningModule':
                return <LearningModuleDetail module={detailView.item as LearningModule} onBack={handleBackFromDetail} t={t} currentLanguage={language} openModal={openModal} closeModal={closeModal} setNotification={setNotification} />;
            case 'lseg':
                return <LSEGEntityDetail entity={detailView.item as LSEGEntity} onBack={handleBackFromDetail} t={t} currentLanguage={language} />;
            case 'coya':
                return <COYAOpportunityDetail opportunity={detailView.item as COYAOpportunity} onBack={handleBackFromDetail} t={t} currentLanguage={language} openModal={openModal} />;
            case 'vep':
                return <VEPNomineeDetail nominee={detailView.item as VEPNominee} onBack={handleBackFromDetail} t={t} currentLanguage={language} />;
            case 'publicRecord':
                 return <PublicRecordDetail record={detailView.item as PublicRecord} onBack={handleBackFromDetail} t={t} currentLanguage={language} />;
            default:
                setDetailView(null);
                return renderModule();
        }
      }
      return renderModule();
  };
  
  if (isLoading) {
      return <div className="min-h-screen flex items-center justify-center bg-background font-sans">Chargement...</div>;
  }

  if (!user && !isGuest) {
      return <Login t={t} />;
  }

  return (
    <div className="min-h-screen bg-background text-text-main font-sans" id="app-container">
      <Header 
        t={t} 
        setLanguage={setLanguage} 
        currentLanguage={language} 
        isLoggedIn={!!user} 
        onLogout={handleLogout} 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchResults={searchResults}
        isSearchFocused={isSearchFocused}
        setIsSearchFocused={setIsSearchFocused}
        onSearchResultClick={handleSearchResultClick}
      />
      {!detailView && <NavBar activeModule={activeModule} setActiveModule={setActiveModule} t={t} />}
      <main className="container mx-auto p-4 md:p-8">
        {renderContent()}
      </main>
      <footer className="text-center p-4 text-xs text-gray-500 border-t border-gray-200 mt-8">
        © 2024 SENEGEL Excellence - The Path of the New Generation
      </footer>
      <Modal 
        isOpen={!!modalContent}
        onClose={closeModal}
        title={modalContent?.title || ''}
      >
        {modalContent?.content}
      </Modal>
      {notification && (
        <Notification message={notification} onClose={() => setNotification(null)} />
      )}
    </div>
  );
};

const App: React.FC = () => (
    <UserProvider>
        <AppContent />
    </UserProvider>
);

export default App;