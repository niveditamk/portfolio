import React, { useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  ExternalLink,
  GitBranch,
  GitFork,
  RefreshCw,
  Star,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GitHubIcon } from './Icons';

export default function GitHubActivity() {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadGitHubData() {
      setLoading(true);
      setError(null);

      try {
        const [userRes, reposRes, eventsRes] = await Promise.all([
          fetch(`https://api.github.com/users/${PROFILE.githubUsername}`),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=8`
          ),
          fetch(
            `https://api.github.com/users/${PROFILE.githubUsername}/events/public?per_page=5`
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          const status = !userRes.ok ? userRes.status : reposRes.status;
          throw new Error(
            status === 403
              ? 'GitHub API public rate limit reached. Open the GitHub profile directly to inspect live repositories.'
              : `GitHub API returned status ${status}`
          );
        }

        const [userData, reposData, eventsData] = await Promise.all([
          userRes.json(),
          reposRes.json(),
          eventsRes.ok ? eventsRes.json() : Promise.resolve([]),
        ]);

        if (!active) return;
        setProfile(userData);
        setRepos(Array.isArray(reposData) ? reposData : []);
        setEvents(Array.isArray(eventsData) ? eventsData : []);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Unable to fetch GitHub activity right now.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadGitHubData();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  const formatDate = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const describeEvent = (ev) => {
    const repo = ev.repo?.name?.replace(`${PROFILE.githubUsername}/`, '') || 'repository';
    switch (ev.type) {
      case 'PushEvent':
        return `Pushed updates to ${repo}`;
      case 'CreateEvent':
        return `Created ${ev.payload?.ref_type || 'resource'} in ${repo}`;
      case 'PullRequestEvent':
        return `${ev.payload?.action || 'Updated'} pull request in ${repo}`;
      case 'WatchEvent':
        return `Starred ${ev.repo?.name || repo}`;
      default:
        return `${ev.type.replace('Event', '')} on ${repo}`;
    }
  };

  return (
    <section id="github" className="section reveal-section">
      <div className="section-title-wrapper">
        <div className="section-tag">
          <GitHubIcon size={14} />
          <span>Open Source &amp; Code</span>
        </div>
        <h2 className="section-title">Live GitHub Activity</h2>
        <p className="section-subtitle">
          Real-time public repositories, primary languages, and recent development activity from GitHub.
        </p>
      </div>

      <div className="github-profile-bar">
        <div className="github-profile-info">
          <div className="github-icon-ring">
            <GitHubIcon size={24} />
          </div>
          <div>
            <div className="github-handle">@{PROFILE.githubUsername}</div>
            <div className="github-meta-line">
              {profile
                ? `${profile.public_repos ?? 0} Public Repositories • ${profile.followers ?? 0} Followers`
                : 'Public repositories & activity feed'}
            </div>
          </div>
        </div>
        <div className="github-bar-actions">
          <button
            type="button"
            className="btn btn-secondary github-refresh-btn"
            onClick={() => setReloadKey((k) => k + 1)}
            disabled={loading}
            aria-label="Refresh GitHub activity"
          >
            <RefreshCw size={16} className={loading ? 'spin-icon' : ''} />
            <span>{loading ? 'Loading...' : 'Refresh'}</span>
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <span>Open GitHub</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>

      {loading && (
        <div className="github-repos-grid" aria-busy="true">
          {[1, 2, 3, 4].map((skeleton) => (
            <div key={skeleton} className="github-repo-card skeleton-card">
              <div className="skeleton-line short"></div>
              <div className="skeleton-line long"></div>
              <div className="skeleton-line medium"></div>
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <div className="github-error-box" role="alert">
          <AlertCircle size={20} />
          <div>
            <strong>GitHub Live Feed Unavailable</strong>
            <p>{error}</p>
          </div>
        </div>
      )}

      {!loading && !error && (
        <>
          <div className="github-repos-grid">
            {repos.map((repo) => (
              <a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="github-repo-card"
              >
                <div className="github-repo-top">
                  <div className="github-repo-name">
                    <GitBranch size={16} />
                    <span>{repo.name}</span>
                  </div>
                  <ExternalLink size={14} className="github-repo-ext" />
                </div>
                <p className="github-repo-desc">
                  {repo.description || 'Repository source code and project documentation on GitHub.'}
                </p>
                <div className="github-repo-footer">
                  <span className="github-lang-pill">
                    {repo.language || 'Documentation / Mixed'}
                  </span>
                  <div className="github-repo-stats">
                    <span title="Stars">
                      <Star size={14} /> {repo.stargazers_count}
                    </span>
                    <span title="Forks">
                      <GitFork size={14} /> {repo.forks_count}
                    </span>
                    <span className="github-updated">Updated {formatDate(repo.updated_at)}</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {events.length > 0 && (
            <div className="github-events-panel">
              <div className="github-events-heading">
                <Activity size={16} />
                <span>Recent Public Activity</span>
              </div>
              <ul className="github-events-list">
                {events.map((ev) => (
                  <li key={ev.id} className="github-event-item">
                    <span>{describeEvent(ev)}</span>
                    <span className="github-event-date">{formatDate(ev.created_at)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}
