import { GithubRepo } from '../types';

const USERNAME = 'abdullah1234-bit';
const EXCLUDED_REPOS = ['machine-learning-model-deployment-render', 'Agent', 'Data-analysis-project'];

export const fetchGithubRepos = async (): Promise<GithubRepo[]> => {
  try {
    const response = await fetch(`https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=100`);
    if (!response.ok) {
      throw new Error('Failed to fetch repositories');
    }
    const repos: GithubRepo[] = await response.json();
    
    // Filter out forks if desired, or just use the exclusion list
    // Also filtering out repos with no description to ensure quality
    return repos.filter(repo => 
      !EXCLUDED_REPOS.includes(repo.name) && 
      !repo.name.toLowerCase().includes('practice') // Optional: remove practice repos
    );
  } catch (error) {
    console.error("Error fetching GitHub repos:", error);
    return [];
  }
};