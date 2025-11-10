import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Job, UserRole, View } from './types';
import { fetchJobs } from './services/googleSheetService';
import { LocalizationProvider, useLocalization } from './hooks/useLocalization';
import RoleSelection from './components/RoleSelection';
import Header from './components/Header';
import JobList from './components/JobList';
import JobDetail from './components/JobDetail';
import PostJob from './components/PostJob';
import Spinner from './components/Spinner';
import Chatbot from './components/Chatbot';
import BottomNav from './components/BottomNav';
import QuickFilters from './components/QuickFilters';
import { quickFilterCategories } from './constants';


const AppContent: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [currentView, setCurrentView] = useState<View>('role_selection');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useLocalization();

  // State for search and filtering
  const [searchQuery, setSearchQuery] = useState('');
  const [minPayment, setMinPayment] = useState('');
  const [maxPayment, setMaxPayment] = useState('');

  // State for favorites
  const [favoriteJobIds, setFavoriteJobIds] = useState<string[]>(() => {
    try {
      const item = window.localStorage.getItem('favoriteJobs');
      return item ? JSON.parse(item) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  });
  
  useEffect(() => {
    try {
      window.localStorage.setItem('favoriteJobs', JSON.stringify(favoriteJobIds));
    } catch (error) {
      console.error(error);
    }
  }, [favoriteJobIds]);

  useEffect(() => {
    if (userRole) {
      setIsLoading(true);
      fetchJobs()
        .then(data => {
          setJobs(data);
          setCurrentView('job_list');
        })
        .catch(() => {
          setError(t('error'));
        })
        .finally(() => {
          setIsLoading(false);
        });
    }
  }, [userRole, t]);
  
  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setMinPayment('');
    setMaxPayment('');
  }, []);

  const filteredJobs = useMemo(() => {
    let jobsToFilter = (currentView === 'favorites_list')
      ? jobs.filter(job => favoriteJobIds.includes(job.id))
      : jobs;

    return jobsToFilter.filter(job => {
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery = query === '' ||
        job.title.toLowerCase().includes(query) ||
        job.description.toLowerCase().includes(query) ||
        job.serviceType.toLowerCase().includes(query);

      const paymentValue = parseInt(job.payment.replace(/\D/g, ''), 10);
      if (isNaN(paymentValue)) return matchesQuery;

      const min = minPayment ? parseInt(minPayment, 10) : 0;
      const max = maxPayment ? parseInt(maxPayment, 10) : Infinity;

      const matchesPayment = paymentValue >= min && paymentValue <= max;

      return matchesQuery && matchesPayment;
    });
  }, [jobs, searchQuery, minPayment, maxPayment, favoriteJobIds, currentView]);


  const handleRoleSelect = (role: UserRole) => {
    setUserRole(role);
  };

  const handleJobSelect = (job: Job) => {
    setSelectedJob(job);
    setCurrentView('job_detail');
  };

  const handleBackFromDetail = () => {
    const lastView = sessionStorage.getItem('lastListView') as View || 'job_list';
    setSelectedJob(null);
    setCurrentView(lastView);
  };
  
  useEffect(() => {
    if (currentView === 'job_list' || currentView === 'favorites_list') {
      sessionStorage.setItem('lastListView', currentView);
    }
  }, [currentView]);

  const handleNavigate = (view: View) => {
    setCurrentView(view);
  };
  
  const toggleFavorite = (jobId: string) => {
    setFavoriteJobIds(prev =>
      prev.includes(jobId)
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };
  
  const renderContent = () => {
    if (currentView === 'role_selection') {
      return <RoleSelection onSelectRole={handleRoleSelect} />;
    }

    // FIX: Removed redundant check for currentView !== 'role_selection'
    // as it's already handled by the `if` block above, which fixes the type error.
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-screen">
          <Spinner />
          <p className="text-secondary mt-4">{t('loading')}</p>
        </div>
      );
    }

    if (error) {
      return <div className="text-center text-red-500 py-10">{error}</div>;
    }

    const MainContent = () => (
      <>
        <div className="bg-gradient-to-br from-primary to-violet-700 text-white hero-bg">
            <div className="container mx-auto px-4 py-12 md:py-20 text-center animate-fade-in">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
                    {currentView === 'favorites_list' ? t('favoritesTitle') : t('heroTitle')}
                </h1>
                <p className="text-lg md:text-xl text-violet-200 mb-8 max-w-2xl mx-auto">
                   {currentView === 'favorites_list' ? '' : t('heroSubtitle')}
                </p>
                <div className="max-w-2xl mx-auto relative">
                    <input
                        type="text"
                        placeholder={t('searchPlaceholder')}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-6 pr-14 py-4 text-lg text-dark rounded-2xl shadow-lg focus:outline-none focus:ring-4 focus:ring-violet-300"
                    />
                    <svg className="absolute right-5 top-1/2 -translate-y-1/2 h-7 w-7 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>
        </div>
        
        <QuickFilters categories={quickFilterCategories} onSelectCategory={setSearchQuery} />

        <div className="bg-slate-100 p-4">
            <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-4">
                <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-gray-700">{t('minPayment')}:</label>
                    <input
                        type="number"
                        placeholder="0"
                        value={minPayment}
                        onChange={(e) => setMinPayment(e.target.value)}
                        className="w-28 px-3 py-2 border border-slate-300 rounded-xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    />
                </div>
                 <div className="flex items-center gap-2">
                    <label className="text-sm font-medium text-gray-700">{t('maxPayment')}:</label>
                    <input
                        type="number"
                        placeholder="10000"
                        value={maxPayment}
                        onChange={(e) => setMaxPayment(e.target.value)}
                        className="w-28 px-3 py-2 border border-slate-300 rounded-xl shadow-sm focus:outline-none focus:ring-primary focus:border-primary"
                    />
                </div>
                <button
                    onClick={clearFilters}
                    className="bg-secondary hover:bg-opacity-80 text-white font-semibold py-2 px-4 rounded-xl transition-colors"
                >
                    {t('clearFilters')}
                </button>
            </div>
        </div>
        
        <div className="pb-24 md:pb-0">
             <JobList 
                jobs={filteredJobs} 
                onJobSelect={handleJobSelect}
                noJobsMessage={currentView === 'favorites_list' ? t('noFavorites') : t('noJobs')}
                favoriteJobIds={favoriteJobIds}
                onToggleFavorite={toggleFavorite}
            />
        </div>
      </>
    );

    return (
      <div className="bg-light min-h-screen">
        <Header 
          userRole={userRole} 
          onNavigate={handleNavigate}
          currentView={currentView}
        />
        <main>
          {(currentView === 'job_list' || currentView === 'favorites_list') && <MainContent />}
          {currentView === 'job_detail' && selectedJob && (
            <JobDetail 
              job={selectedJob} 
              onBack={handleBackFromDetail} 
              isFavorite={favoriteJobIds.includes(selectedJob.id)}
              onToggleFavorite={toggleFavorite}
            />
          )}
          {currentView === 'post_job' && <PostJob onBack={() => setCurrentView('job_list')} />}
        </main>
        
        <Chatbot 
            allJobs={jobs} 
            onJobSelect={handleJobSelect}
            favoriteJobIds={favoriteJobIds}
            onToggleFavorite={toggleFavorite}
            isOpen={currentView === 'chat'}
            onClose={() => setCurrentView('job_list')}
        />

        {/* FIX: Removed redundant check for currentView !== 'role_selection'
            as it's already handled by the `if` block at the start of `renderContent`, which fixes the type error. */}
        {userRole && currentView !== 'job_detail' && currentView !== 'chat' && (
           <BottomNav 
                userRole={userRole}
                currentView={currentView}
                onNavigate={handleNavigate}
           />
        )}
      </div>
    );
  };
  
  return <>{renderContent()}</>;
};

const App: React.FC = () => (
  <LocalizationProvider>
    <AppContent />
  </LocalizationProvider>
);

export default App;