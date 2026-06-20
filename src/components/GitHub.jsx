import React, { useState, useEffect } from 'react';
import { portfolioData } from '../config/portfolio';
import { motion } from 'framer-motion';
import { FiGithub, FiGitBranch, FiStar, FiBook, FiActivity } from 'react-icons/fi';

const GitHub = () => {
  const githubUrl = portfolioData.personal.contact.github;
  const username = githubUrl.split('/').pop() || 'umesh-dev';
  
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Fetch GitHub Details
  useEffect(() => {
    const fetchGitHubData = async () => {
      try {
        setLoading(true);
        // Fetch profile
        const profileRes = await fetch(`https://api.github.com/users/${username}`);
        if (!profileRes.ok) throw new Error('API Rate Limit or User Not Found');
        const profileData = await profileRes.json();
        setProfile(profileData);

        // Fetch repos
        const reposRes = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`);
        if (!reposRes.ok) throw new Error('Failed to fetch repositories');
        const reposData = await reposRes.json();
        setRepos(reposData);
        setError(false);
      } catch (err) {
        console.warn('GitHub API failure, falling back to mock data:', err.message);
        setError(true);
        // Load mock fallback data
        setProfile({
          avatar_url: portfolioData.personal.avatar,
          name: portfolioData.personal.name,
          login: username,
          bio: "Aspiring Full Stack Web Developer | MERN Stack Enthusiast",
          public_repos: 12,
          followers: 48,
          following: 64,
        });
        setRepos([
          {
            name: "millet-roti-delivery",
            description: "Online ordering and delivery workflow website for a healthy millet roti startup.",
            stargazers_count: 5,
            forks_count: 2,
            language: "JavaScript",
            html_url: "https://github.com/umesh-dev/millet-roti-delivery"
          },
          {
            name: "student-manager",
            description: "CRUD dashboard for logging student files, grades, and records.",
            stargazers_count: 3,
            forks_count: 1,
            language: "JavaScript",
            html_url: "https://github.com/umesh-dev/student-manager"
          },
          {
            name: "weather-now",
            description: "Interactive visual weather forecasting dashboard using OpenWeather APIs.",
            stargazers_count: 2,
            forks_count: 0,
            language: "JavaScript",
            html_url: "https://github.com/umesh-dev/weather-now"
          },
          {
            name: "task-board",
            description: "Elegant drag-and-drop Kanban task organizer with Framer Motion.",
            stargazers_count: 4,
            forks_count: 1,
            language: "JavaScript",
            html_url: "https://github.com/umesh-dev/task-board"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGitHubData();
  }, [username]);

  // Generate simulated contribution data for the heat map
  // 53 columns (weeks) x 7 rows (days)
  const generateContributionGrid = () => {
    const grid = [];
    const colors = [
      'bg-slate-100 dark:bg-slate-800',                     // 0 contributions
      'bg-emerald-200 dark:bg-emerald-950/80',              // Low contributions
      'bg-emerald-400 dark:bg-emerald-800/80',              // Medium-low
      'bg-emerald-500 dark:bg-emerald-600',                 // Medium-high
      'bg-emerald-600 dark:bg-emerald-400',                 // High contributions
    ];

    // Seeded pseudo-random layout to make it look realistic but consistent
    for (let c = 0; c < 38; c++) { // Adjust columns for responsiveness
      const week = [];
      for (let r = 0; r < 7; r++) {
        const hash = (c * 7 + r) % 13;
        let colorIdx = 0;
        if (hash === 1 || hash === 3 || hash === 5) colorIdx = 1;
        else if (hash === 2 || hash === 8) colorIdx = 2;
        else if (hash === 4 || hash === 9) colorIdx = 3;
        else if (hash === 7) colorIdx = 4;
        
        week.push(colors[colorIdx]);
      }
      grid.push(week);
    }
    return grid;
  };

  const contributionGrid = generateContributionGrid();

  return (
    <section id="github" className="py-20 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-200/50 dark:border-slate-800/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display text-slate-800 dark:text-white mb-4">
            GitHub <span className="text-gradient">Contributions</span>
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto" />
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto mt-4 font-sans">
            A look into my open-source codebases, updates, and developer activity.
          </p>
        </div>

        {loading ? (
          // Loading skeletons
          <div className="max-w-4xl mx-auto space-y-8 animate-pulse">
            <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-3xl" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(n => (
                <div key={n} className="h-40 bg-slate-200 dark:bg-slate-800 rounded-3xl" />
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto flex flex-col gap-10">
            
            {/* GitHub Profile Banner Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/50 flex flex-col md:flex-row items-center gap-6 justify-between"
            >
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <img
                  src={profile?.avatar_url}
                  alt={profile?.name || username}
                  className="w-20 h-20 rounded-full border-4 border-primary/20 bg-slate-200 shadow-md"
                />
                <div>
                  <h3 className="text-xl font-bold font-display text-slate-800 dark:text-white flex items-center justify-center sm:justify-start gap-2">
                    {profile?.name || username}
                    <a 
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-primary dark:hover:text-accent"
                    >
                      <FiGithub className="w-5 h-5" />
                    </a>
                  </h3>
                  <p className="text-sm font-mono text-primary dark:text-accent mb-2">@{profile?.login}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-sans max-w-md">
                    {profile?.bio || 'Full Stack Web Developer & Problem Solver'}
                  </p>
                </div>
              </div>

              {/* Statistics Counters */}
              <div className="flex gap-6 sm:gap-8 border-t md:border-t-0 border-slate-200 dark:border-slate-800 pt-6 md:pt-0 w-full md:w-auto justify-center">
                <div className="text-center">
                  <span className="block text-2xl font-extrabold text-slate-800 dark:text-white font-mono">{profile?.public_repos}</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Repos</span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-extrabold text-slate-800 dark:text-white font-mono">{profile?.followers}</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Followers</span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-extrabold text-slate-800 dark:text-white font-mono">{profile?.following}</span>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">Following</span>
                </div>
              </div>
            </motion.div>

            {/* Simulated Contribution Activity Heatmap */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 sm:p-8 rounded-3xl shadow-lg border border-slate-200/50 dark:border-slate-800/50"
            >
              <div className="flex items-center gap-2 mb-6">
                <FiActivity className="w-5 h-5 text-emerald-500 animate-pulse" />
                <h4 className="text-base font-bold text-slate-800 dark:text-white font-display">
                  Simulated Contribution Activity (Past Year)
                </h4>
                {error && (
                  <span className="text-[10px] bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-md ml-auto border border-amber-500/20 font-bold">
                    Demo Mode
                  </span>
                )}
              </div>

              {/* Grid Scroll Wrapper */}
              <div className="overflow-x-auto pb-2">
                <div className="flex gap-1 min-w-[500px] justify-between">
                  {contributionGrid.map((week, wIdx) => (
                    <div key={wIdx} className="flex flex-col gap-1">
                      {week.map((color, dIdx) => (
                        <div
                          key={dIdx}
                          className={`w-2.5 h-2.5 rounded-sm transition-all hover:scale-125 ${color}`}
                          title={`Contributions level on day ${dIdx + 1}, week ${wIdx + 1}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-slate-400 font-bold mt-4 pt-4 border-t border-slate-100 dark:border-slate-850/80">
                <span>Learn more at GitHub</span>
                <div className="flex items-center gap-1.5">
                  <span>Less</span>
                  <div className="w-2.5 h-2.5 bg-slate-100 dark:bg-slate-800 rounded-sm" />
                  <div className="w-2.5 h-2.5 bg-emerald-200 dark:bg-emerald-950/80 rounded-sm" />
                  <div className="w-2.5 h-2.5 bg-emerald-400 dark:bg-emerald-800/80 rounded-sm" />
                  <div className="w-2.5 h-2.5 bg-emerald-500 dark:bg-emerald-600 rounded-sm" />
                  <div className="w-2.5 h-2.5 bg-emerald-600 dark:bg-emerald-400 rounded-sm" />
                  <span>More</span>
                </div>
              </div>
            </motion.div>

            {/* Repos Grid */}
            <div>
              <h4 className="text-lg font-bold font-display text-slate-800 dark:text-white mb-6 pl-2">
                Recent Repositories
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {repos.map((repo, idx) => (
                  <motion.a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="glass-card p-6 rounded-3xl shadow-md hover:shadow-lg border border-slate-200/50 dark:border-slate-800/50 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-primary dark:text-accent font-bold mb-3">
                        <FiBook className="w-4 h-4" />
                        <span className="text-sm font-extrabold font-mono truncate">{repo.name}</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed line-clamp-2 h-8">
                        {repo.description || 'No description provided.'}
                      </p>
                    </div>

                    <div className="flex items-center gap-4 text-xs font-semibold text-slate-400">
                      {repo.language && (
                        <span className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> {repo.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <FiStar className="w-3.5 h-3.5 text-yellow-500" /> {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <FiGitBranch className="w-3.5 h-3.5" /> {repo.forks_count || 0}
                      </span>
                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};

export default GitHub;
