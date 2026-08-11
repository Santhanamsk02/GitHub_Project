/**
 * Curated Seminar Video Tutorials with YouTube Embeds, Topics, Duration & Key Takeaways
 */

export const VIDEO_RESOURCES = [
  {
    id: "seminar-video-1",
    title: "1. Seminar Video 1 — Git Version Control Fundamentals & Architecture",
    category: "Git",
    difficulty: "Beginner",
    duration: "12:30",
    youtubeId: "0_jt88gn14c", // User video 1
    isFeatured: true,
    description: "Official seminar video tutorial introducing Git distributed architecture, repository initialization, three trees (Working tree, Staging, HEAD), and fundamental commit workflows.",
    keyTakeaways: [
      "Understand the Three States of Git: Working Tree, Index (Staging), and HEAD",
      "Initializing repositories and configuring global user credentials",
      "Creating clean, atomic commit snapshots with descriptive messages"
    ],
    keyCommands: ["git init", "git status", "git add .", "git commit -m \"msg\"", "git log --oneline"]
  },
  {
    id: "seminar-video-2",
    title: "2. Seminar Video 2 — Branching, Merging & Conflict Resolution",
    category: "Git",
    difficulty: "Intermediate",
    duration: "15:45",
    youtubeId: "Z5_q4H-zjUA", // User video 2
    isFeatured: true,
    description: "Official seminar video tutorial mastering lightweight Git branch pointers, switching branches, Fast-Forward vs 3-Way merges, and resolving code merge conflicts step-by-step.",
    keyTakeaways: [
      "How lightweight branch pointers work in the .git object directory",
      "Switching branches safely using modern git switch commands",
      "Identifying conflict markers (<<<<<<<, =======, >>>>>>>) and resolving them cleanly"
    ],
    keyCommands: ["git branch", "git switch -c <name>", "git merge <branch>", "git merge --abort"]
  },
  {
    id: "seminar-video-3",
    title: "3. Seminar Video 3 — GitHub Collaboration, Pull Requests & Code Reviews",
    category: "GitHub",
    difficulty: "Intermediate",
    duration: "18:20",
    youtubeId: "g3mo1Zn7faE", // User video 3
    isFeatured: true,
    description: "Official seminar video tutorial guiding through connecting remote repositories, fork & clone workflows, opening Pull Requests, code reviews, and branch protection rules.",
    keyTakeaways: [
      "Setting up upstream tracking remotes with git remote and git push -u origin main",
      "The Pull Request lifecycle: discussions, inline reviews, and automated CI checks",
      "Protecting main branches and enforcing peer code review requirements"
    ],
    keyCommands: ["git remote -v", "git push -u origin main", "git pull --rebase", "gh pr create"]
  },
  {
    id: "seminar-video-4",
    title: "4. Seminar Video 4 — GitLab CI/CD Automation & DevOps Pipelines",
    category: "GitLab",
    difficulty: "Advanced",
    duration: "20:10",
    youtubeId: "8AxtvhaQrcM", // User video 4
    isFeatured: true,
    description: "Official seminar video tutorial demonstrating end-to-end DevOps automation using GitLab CI/CD, configuring .gitlab-ci.yml pipeline stages, runners, automated testing, and deployments.",
    keyTakeaways: [
      "Writing structured .gitlab-ci.yml pipeline stages: build, test, and deploy",
      "Utilizing GitLab Runners inside isolated Docker containers",
      "Managing pipeline artifacts, dependency caching, and environment deployments"
    ],
    keyCommands: [".gitlab-ci.yml", "gitlab-runner exec docker test", "CI/CD Pipeline Stages"]
  },
  {
    id: "video-1",
    title: "5. Git Basics & What is Version Control?",
    category: "Git",
    difficulty: "Beginner",
    duration: "10:15",
    youtubeId: "2ReR1YJrNOM",
    description: "High-level overview of distributed version control, tracking snapshots, and how Git protects source code from data loss.",
    keyTakeaways: [
      "Understand why version control is critical for modern software development",
      "Differences between centralized VCS vs distributed VCS",
      "How Git stores snapshots rather than simple file diffs"
    ],
    keyCommands: ["git --version", "git help"]
  },
  {
    id: "video-2",
    title: "6. Git Installation & Global Configuration",
    category: "Git",
    difficulty: "Beginner",
    duration: "08:30",
    youtubeId: "8JJ1Mx1Dy3A",
    description: "Step-by-step setup on Windows, macOS, and Linux. Configuring your user profile, default branch name, and SSH credentials.",
    keyTakeaways: [
      "Setting up user name and email linked to your GitHub/GitLab account",
      "Configuring VS Code as default Git editor",
      "Configuring core.autocrlf line-ending preferences across OS platforms"
    ],
    keyCommands: ["git config --global user.name \"Name\"", "git config --global user.email \"email@domain.com\"", "git config --list"]
  },
  {
    id: "video-3",
    title: "7. Essential Git Commands Cheat-Sheet",
    category: "Git",
    difficulty: "Beginner",
    duration: "14:20",
    youtubeId: "HVsySz-h9r4",
    description: "Rapid-fire walkthrough of the top 10 commands every developer runs daily in their terminal.",
    keyTakeaways: [
      "Navigating repositories seamlessly with `git status`",
      "Inspecting unstaged vs staged modifications with `git diff`",
      "Viewing compact one-line commit logs with `git log --oneline`"
    ],
    keyCommands: ["git status", "git diff", "git log --oneline --graph", "git show"]
  },
  {
    id: "video-4",
    title: "8. Git Init — Creating Local Repositories",
    category: "Git",
    difficulty: "Beginner",
    duration: "07:45",
    youtubeId: "RGOj5yH7evk",
    description: "Deep dive into `git init`, inspecting the hidden `.git` folder, and understanding the Git object storage.",
    keyTakeaways: [
      "How `git init` transforms an ordinary folder into a version-controlled repository",
      "Anatomy of the `.git` folder: `objects`, `refs`, `HEAD`, `hooks`",
      "How to safely delete or reset local repository tracking"
    ],
    keyCommands: ["git init", "ls -la .git", "cat .git/HEAD"]
  },
  {
    id: "video-5",
    title: "9. Git Add — Staging Area & The Index",
    category: "Git",
    difficulty: "Beginner",
    duration: "09:50",
    youtubeId: "mJ-qvsxPHpY",
    description: "Understand the staging area (Index) and learn how to selectively stage files and patches before committing.",
    keyTakeaways: [
      "Why staging is distinct from committing",
      "Staging specific files vs staging entire directories with `git add .`",
      "Interactive patch staging with `git add -p` to stage specific lines"
    ],
    keyCommands: ["git add <file>", "git add .", "git add -p", "git reset <file>"]
  },
  {
    id: "video-6",
    title: "10. Git Commit — Crafting Meaningful Snapshots",
    category: "Git",
    difficulty: "Beginner",
    duration: "11:10",
    youtubeId: "ecK3EnyGD8o",
    description: "How Git creates commit objects, assigns SHA hashes, and the golden rules of writing professional commit messages.",
    keyTakeaways: [
      "Atomic commits: grouping related changes into clean commits",
      "Conventional commit prefixes (`feat:`, `fix:`, `docs:`, `refactor:`)",
      "Amending your latest commit with `git commit --amend`"
    ],
    keyCommands: ["git commit -m \"msg\"", "git commit --amend", "git log -n 5"]
  },
  {
    id: "video-7",
    title: "11. Git Branching — Isolated Feature Workflows",
    category: "Git",
    difficulty: "Intermediate",
    duration: "15:40",
    youtubeId: "e2IbNHi4uCI",
    description: "Learn how lightweight Git branch pointers work, switching branches, and organizing development workflows.",
    keyTakeaways: [
      "Creating branches with `git branch` and switching with `git switch`",
      "Why Git branches cost zero storage overhead and take milliseconds to create",
      "Branch naming conventions: `feature/`, `bugfix/`, `release/`, `hotfix/`"
    ],
    keyCommands: ["git branch", "git switch -c <name>", "git branch -d <name>", "git branch -a"]
  },
  {
    id: "video-8",
    title: "12. Git Merge & Conflict Resolution",
    category: "Git",
    difficulty: "Intermediate",
    duration: "16:25",
    youtubeId: "JtIX3HJKwfo",
    description: "Master Fast-Forward merges, 3-way merges, interpreting conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`), and VS Code merge editors.",
    keyTakeaways: [
      "Differences between fast-forward and 3-way merge commits",
      "How to interpret and resolve conflicting lines in code",
      "Aborting a conflicted merge cleanly with `git merge --abort`"
    ],
    keyCommands: ["git merge <branch>", "git merge --abort", "git mergetool"]
  },
  {
    id: "video-9",
    title: "13. GitHub Introduction — The Social Coding Platform",
    category: "GitHub",
    difficulty: "Beginner",
    duration: "12:00",
    youtubeId: "w3jLJU7DT5E",
    description: "Tour the GitHub ecosystem: profile customization, repositories, stars, forks, notifications, and Markdown README design.",
    keyTakeaways: [
      "Navigating the GitHub UI and developer settings",
      "Understanding public vs private repository access permissions",
      "Crafting stunning profile README pages with Markdown badges"
    ],
    keyCommands: ["SSH Key Setup", "GitHub CLI (gh)"]
  },
  {
    id: "video-10",
    title: "14. GitHub Repositories — Push, Remote & Upstream",
    category: "GitHub",
    difficulty: "Beginner",
    duration: "13:15",
    youtubeId: "USjZcfj8yxE",
    description: "Connect your local repository to a remote GitHub repository using HTTPS and SSH authentication keys.",
    keyTakeaways: [
      "Adding remote origin URLs with `git remote add origin`",
      "Pushing initial commits with upstream tracking (`git push -u origin main`)",
      "Renaming default branches from `master` to `main`"
    ],
    keyCommands: ["git remote -v", "git remote add origin <url>", "git push -u origin main"]
  },
  {
    id: "video-11",
    title: "15. Git Push, Pull & Fetch Decoded",
    category: "Git",
    difficulty: "Intermediate",
    duration: "14:50",
    youtubeId: "FnUz_pUuG_U",
    description: "Never suffer an unexpected merge conflict again: learn why `git fetch` is safer than `git pull` and how remote tracking branches sync.",
    keyTakeaways: [
      "`git fetch` updates local tracking branches (`origin/main`) without modifying working files",
      "`git pull` = `git fetch` + `git merge FETCH_HEAD`",
      "Using `git pull --rebase` to avoid cluttered merge commits"
    ],
    keyCommands: ["git fetch origin", "git pull origin main", "git pull --rebase origin main"]
  },
  {
    id: "video-12",
    title: "16. Pull Requests & Code Review Masterclass",
    category: "GitHub",
    difficulty: "Intermediate",
    duration: "18:30",
    youtubeId: "8lGpZkjnkt4",
    description: "Complete guide to creating Pull Requests, requesting team reviews, inline code comments, suggestions, and merge strategies (Squash & Merge).",
    keyTakeaways: [
      "Creating professional PR descriptions with issue linkages (`Fixes #42`)",
      "Reviewing file diffs and adding inline suggested changes",
      "Understanding Merge Commit vs Squash and Merge vs Rebase and Merge"
    ],
    keyCommands: ["gh pr create", "gh pr review", "git push origin <branch>"]
  },
  {
    id: "video-13",
    title: "17. GitHub Issues, Milestones & Projects (Agile)",
    category: "GitHub",
    difficulty: "Beginner",
    duration: "12:45",
    youtubeId: "gxb4U4d9nps",
    description: "Organize tasks, bugs, and feature roadmaps using GitHub Issues, Kanban project boards, issue templates, and milestone trackers.",
    keyTakeaways: [
      "Creating issue templates with YAML schemas",
      "Assigning labels, milestones, and team assignees",
      "Automating Kanban board cards when PRs are opened and merged"
    ],
    keyCommands: ["GitHub Project Boards", "Issue Templates (.github/ISSUE_TEMPLATE)"]
  },
  {
    id: "video-14",
    title: "18. GitLab Introduction & Architecture",
    category: "GitLab",
    difficulty: "Intermediate",
    duration: "15:10",
    youtubeId: "qP8c9w9r3rY",
    description: "Explore the all-in-one DevOps platform: GitLab Groups, Subgroups, Projects, Merge Requests, and Container Registry.",
    keyTakeaways: [
      "GitLab hierarchy: Namespaces, Groups, and Subgroups",
      "Comparing GitLab Merge Requests against GitHub Pull Requests",
      "Built-in security scanning, code quality, and container registries"
    ],
    keyCommands: ["GitLab Web IDE", "GitLab CI Runner registration"]
  },
  {
    id: "video-15",
    title: "19. GitLab CI/CD & Automated Pipeline Workflows",
    category: "GitLab",
    difficulty: "Advanced",
    duration: "21:00",
    youtubeId: "Jav4vbUrqII",
    description: "Build an automated build, test, and container deployment pipeline from scratch using `.gitlab-ci.yml` and GitLab Runners.",
    keyTakeaways: [
      "Writing pipeline stages: `build`, `test`, `security`, `deploy`",
      "Configuring Docker-in-Docker runners and caching npm dependencies",
      "Triggering manual deployments to staging and production environments"
    ],
    keyCommands: [".gitlab-ci.yml", "gitlab-runner exec docker test"]
  }
];
