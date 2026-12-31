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
  topics?: string[];
  default_branch?: string;
  permissions?: GitHubPermissions;
}

export interface GitHubDeleteResult {
  repo: string;
  status: number;
}

export interface GitHubDeleteRequest {
  repos: string[];
}

export interface GitHubDeleteResponse {
  results: GitHubDeleteResult[];
}

export interface GitHubVisibilityRequest {
  repos: string[];
  private: boolean;
}

export interface GitHubVisibilityResult {
  repo: string;
  status: number;
  private?: boolean;
}

export interface GitHubVisibilityResponse {
  results: GitHubVisibilityResult[];
}

export interface GitHubArchiveRequest {
  repos: string[];
  archived: boolean;
}

export interface GitHubArchiveResult {
  repo: string;
  status: number;
  archived?: boolean;
}

export interface GitHubArchiveResponse {
  results: GitHubArchiveResult[];
}
