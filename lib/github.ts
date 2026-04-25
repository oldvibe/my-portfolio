export interface GitHubRepo {
  id: number;
  name: string;
  description: string;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  topics: string[];
}

export async function getProjects(): Promise<GitHubRepo[]> {
  try {
    const response = await fetch("https://api.github.com/users/oldvibe/repos?sort=updated&per_page=100", {
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!response.ok) {
      throw new Error("Failed to fetch repositories");
    }

    const repos: GitHubRepo[] = await response.json();

    // Filter and prioritize
    const filteredRepos = repos.filter(repo => repo.description || repo.topics.length > 0);

    // Sort: Priority to specific projects mentioned by user
    const priorityProjects = [
      "ft_irc", 
      "java-localserver", 
      "graphql", 
      "forest-prediction", 
      "crossword", 
      "clonernews", 
      "bomberman-dom", 
      "backtesting-sp500", 
      "Zone-01-01blog",
      "minishell"
    ];
    
    return filteredRepos.sort((a, b) => {
      const aPriority = priorityProjects.includes(a.name.toLowerCase()) ? 1 : 0;
      const bPriority = priorityProjects.includes(b.name.toLowerCase()) ? 1 : 0;
      
      if (aPriority !== bPriority) return bPriority - aPriority;
      return b.stargazers_count - a.stargazers_count;
    });
  } catch (error) {
    console.error("GitHub API Error:", error);
    return [];
  }
}
