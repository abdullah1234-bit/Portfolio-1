import React, { useEffect, useState } from 'react';
import { Github, ExternalLink, Loader, FolderGit2 } from 'lucide-react';
import { fetchGithubRepos } from '../services/githubService';
import { GithubRepo, ProjectFilter } from '../types';

const FILTERS: ProjectFilter[] = [
  { label: 'All', value: 'all' },
  { label: 'Python', value: 'Python' },
  { label: 'Web', value: 'web' }, // Mapping JavaScript/TypeScript/HTML to 'web'
  { label: 'Notebooks', value: 'Jupyter Notebook' }
];

const Projects: React.FC = () => {
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const loadRepos = async () => {
      const data = await fetchGithubRepos();
      setRepos(data);
      setLoading(false);
    };
    loadRepos();
  }, []);

  const getFilteredRepos = () => {
    if (filter === 'all') return repos;
    if (filter === 'web') {
        return repos.filter(repo => 
            ['JavaScript', 'TypeScript', 'HTML', 'CSS'].includes(repo.language || '')
        );
    }
    return repos.filter(repo => repo.language === filter);
  };

  const filteredRepos = getFilteredRepos();

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-dark transition-colors">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mb-8"></div>
          
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  filter === f.value 
                    ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                    : 'bg-white dark:bg-darklighter text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader className="animate-spin text-primary" size={40} />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredRepos.length > 0 ? (
                filteredRepos.map((repo) => (
                <div key={repo.id} className="group bg-white dark:bg-darklighter rounded-2xl overflow-hidden border border-gray-100 dark:border-gray-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full">
                    <div className="h-3 bg-gradient-to-r from-primary to-secondary"></div>
                    <div className="p-6 flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
                            <FolderGit2 size={24} className="text-gray-700 dark:text-gray-300" />
                        </div>
                        <div className="flex gap-2">
                        <a 
                            href={repo.html_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2 text-gray-500 hover:text-primary transition-colors"
                        >
                            <Github size={20} />
                        </a>
                        {repo.homepage && (
                            <a 
                            href={repo.homepage} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="p-2 text-gray-500 hover:text-secondary transition-colors"
                            >
                            <ExternalLink size={20} />
                            </a>
                        )}
                        </div>
                    </div>

                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{repo.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3 flex-1">
                        {repo.description || 'No description provided.'}
                    </p>

                    <div className="flex items-center justify-between mt-auto">
                        <span className="text-xs font-mono px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-full text-gray-600 dark:text-gray-300">
                        {repo.language || 'Code'}
                        </span>
                    </div>
                    </div>
                </div>
                ))
            ) : (
                <div className="col-span-full text-center py-10 text-gray-500">
                    No projects found for this filter.
                </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;