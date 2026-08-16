import { useGitHubData } from './hooks/useGitHubData';
import { AmbientBackground } from './components/layout/AmbientBackground';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { ProjectsSection } from './components/projects/ProjectsSection';
import { SkillsSection } from './components/skills/SkillsSection';
import { ContactSection } from './components/contact/ContactSection';
import { Footer } from './components/layout/Footer';
import './styles/main.css';

export function App() {
  const {
    profile,
    filteredRepos,
    languages,
    totalStars,
    totalForks,
    isLoading,
    isFallback,
    lastSynced,
    username,
    setUsername,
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
      {/* Dynamic Animated Canvas Background */}
      <AmbientBackground />

      {/* Top Navigation Bar */}
      <Navbar
        username={username}
        onUsernameChange={setUsername}
        onRefresh={refetch}
        isLoading={isLoading}
        isFallback={isFallback}
        lastSynced={lastSynced}
      />

      {/* Main Page Content */}
      <main>
        <HeroSection
          profile={profile}
          totalStars={totalStars}
          totalForks={totalForks}
          reposCount={filteredRepos.length}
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

        <SkillsSection languages={languages} />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
