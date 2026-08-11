import React from 'react';
import { 
  GitCommit, 
  GitBranch, 
  GitPullRequest, 
  ShieldCheck, 
  Terminal, 
  Users, 
  CheckCircle2, 
  Cpu 
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const QuickOverview = () => {
  const { navigateTo } = useTheme();

  const stats = [
    { label: 'Comprehensive Slide Decks', value: '7', icon: GitCommit, color: 'text-github-accent' },
    { label: 'Practical Video Tutorials', value: '19+', icon: Terminal, color: 'text-github-purpleBright' },
    { label: 'Battle Arena Questions', value: '30', icon: GitBranch, color: 'text-git-orange' },
    { label: 'Team Competition Mode', value: '2 Teams', icon: Users, color: 'text-github-greenBright' },
  ];

  const seminarTopics = [
    { title: 'Three Trees Architecture', desc: 'Working Directory, Staging Index, and Commit HEAD repository objects.' },
    { title: 'Branching & Merge Conflicts', desc: 'Fast-forward, 3-way recursive merges, and manual conflict resolution.' },
    { title: 'Remote Workflows & PRs', desc: 'Forks, remotes, push/pull mechanics, and code review best practices.' },
    { title: 'GitLab CI/CD Automation', desc: 'Continuous integration, runners, .gitlab-ci.yml pipeline execution.' },
    { title: 'Disaster Recovery with Reflog', desc: 'Undoing hard resets, restoring deleted branches, and cherry-picking.' },
    { title: 'Team Battle Arena Quiz', desc: 'Live alternating 30-question showdown with real-time performance analytics.' }
  ];

  return (
    <section className="py-14 relative z-10 border-t border-github-border/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-xl bg-github-dark/60 border border-github-border/70 backdrop-blur-md flex items-center gap-4 hover:border-github-borderLight transition-all"
              >
                <div className="p-3 rounded-lg bg-github-card border border-github-border">
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <div>
                  <div className="text-2xl font-black text-white font-mono tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-xs text-github-muted font-medium">
                    {item.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Seminar Curriculum Overview */}
        <div className="rounded-2xl bg-github-dark/80 border border-github-border p-6 sm:p-10 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-github-border/60">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-git-orange font-semibold uppercase tracking-wider mb-2">
                <Cpu className="w-4 h-4" /> Seminar Curriculum
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                What We Are Covering Today
              </h3>
            </div>
            <button
              onClick={() => navigateTo('quiz')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-git-orange hover:bg-red-600 text-white font-bold text-sm shadow-glow-orange transition-all"
            >
              Test Knowledge in Quiz →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-8">
            {seminarTopics.map((topic, i) => (
              <div key={i} className="p-4 rounded-xl bg-github-card/40 border border-github-border/50 hover:bg-github-card/70 transition-colors">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-github-greenBright shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">
                      {topic.title}
                    </h4>
                    <p className="text-xs text-github-muted leading-relaxed">
                      {topic.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
