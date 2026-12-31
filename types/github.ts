export interface GitHubPermissions {
  admin?: boolean;
  maintain?: boolean;
  push?: boolean;
  triage?: boolean;
  pull?: boolean;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  private: boolean;
  fork: boolean;
  archived: boolean;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  language: string | null;
  size: number;
  created_at: string;
  updated_at: string;
  pushed_at: string | null;
  permissions?: GitHubPermissions;
}

export interface GitHubDeleteResult {
  repo: string;
  status: number;
}

export interface GitHubDeleteRequest {
  repos: string[];
  accessToken?: string;
}

export interface GitHubDeleteResponse {
  results: GitHubDeleteResult[];
}
