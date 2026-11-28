import { useGitHubData } from './hooks/useGitHubData';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { ExperienceSection } from './components/experience/ExperienceSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/layout/Footer';
import './styles/main.css';

export function App() {
  const {
    profile,
    repos,
    filteredRepos,
    languages,
    totalStars,
    totalForks,
    isLoading,
    isFallback,
    isError,
    errorMessage,
    lastSynced,
    username,
    searchQuery,
    setSearchQuery,
    selectedLanguage,
    setSelectedLanguage,
    sortBy,
    setSortBy,
    refetch
  } = useGitHubData();

  return (
    <div className="app-root" style={{ minHeight: '100vh', position: 'relative' }}>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>

      {/* Dynamic Animated Canvas Background */}
      <AmbientBackground />

      {/* Top Navigation Bar */}
      <Navbar
        username={username}
        onRefresh={refetch}
        isLoading={isLoading}
        isFallback={isFallback}
        isError={isError}
        errorMessage={errorMessage}
        lastSynced={lastSynced}
      />

      {/* Main Page Content */}
      <main id="main-content">
        <HeroSection
          profile={profile}
          totalStars={totalStars}
          totalForks={totalForks}
          reposCount={repos.length}
        />

        <ProjectsSection
          repos={filteredRepos}
          languages={languages}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedLanguage={selectedLanguage}
          onLanguageSelect={setSelectedLanguage}
          sortBy={sortBy}
          onSortChange={setSortBy}
          isLoading={isLoading}
        />

        <ExperienceSection />

        <SkillsSection languages={languages} />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
