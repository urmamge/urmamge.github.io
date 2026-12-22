declare module 'virtual:repos' {
  /** One of my public GitHub repos, from the github-repos plugin in vite.config.ts. */
  export interface Repo {
    name: string;
    description: string | null;
    language: string | null;
    /** When it was last pushed to, as an ISO date. */
    pushedAt: string;
    url: string;
  }
  const repos: Repo[];
  export default repos;
}
