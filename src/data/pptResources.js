/**
 * Curated Seminar Presentation Decks with Interactive Slides and Presenter Notes
 */

export const PPT_RESOURCES = [
  {
    id: "master-git-github-gitlab",
    title: "Official Seminar Presentation — Git, GitHub & GitLab (Master Deck)",
    category: "Git",
    badge: "Official Seminar PPT",
    isFeatured: true,
    slidesCount: 36,
    fileType: "PPTX",
    fileSize: "2.8 MB",
    filePath: "/ppt/Git, GitHub & GitLab Presentation ( Without Video).pptx",
    downloadFileName: "Git, GitHub & GitLab Presentation ( Without Video).pptx",
    description: "The complete official college seminar master presentation deck covering Git Version Control Architecture, GitHub Collaborative Workflows, and GitLab CI/CD DevOps pipelines.",
    topics: ["Official Presentation", "Git Architecture", "GitHub Pull Requests", "GitLab CI/CD", "Branching & Merging", "Team Collaboration"],
    slides: [
      {
        slideNumber: 1,
        title: "Git, GitHub & GitLab Master Presentation",
        subtitle: "College Technical Seminar Series",
        content: [
          "Welcome to today's interactive Git, GitHub & GitLab Technical Seminar",
          "Master modern software version control, cloud collaboration, and DevOps automation",
          "From first commit to enterprise CI/CD deployment pipelines",
          "Interactive live team showdown and Q&A challenge"
        ],
        codeSnippet: "$ git --version\ngit version 2.45.0\n$ gh --version\ngh version 2.48.0",
        presenterNotes: "Welcome all students and faculty. Announce that the complete official PPTX deck can be downloaded directly from this card, and walk through the seminar objectives."
      },
      {
        slideNumber: 2,
        title: "Why Version Control is Essential",
        subtitle: "The Foundation of Every Engineering Team",
        content: [
          "Version Control Systems (VCS) track and record every change made to source files over time",
          "Eliminates messy file naming ('final_v2_final_final.zip')",
          "Enables multiple engineers to write code simultaneously without overwriting work",
          "Provides a complete, immutable audit trail of who changed what, when, and why"
        ],
        codeSnippet: "# Without Git: project_v1.zip, project_final.zip, project_really_final.zip\n# With Git: Clean commit history with cryptographic SHA-1 hashes",
        presenterNotes: "Ask the audience if they have ever lost code or overwritten a classmate's file in a group project. Emphasize why Git solves this permanently."
      },
      {
        slideNumber: 3,
        title: "Git Architecture: The Three States",
        subtitle: "Working Tree, Staging Area (Index), and Repository Database",
        content: [
          "1. Working Directory: Your active project workspace where files are edited",
          "2. Staging Area (Index): The intermediate staging environment where snapshots are curated",
          "3. Git Directory (.git): The permanent object database storing compressed Blobs, Trees, and Commits"
        ],
        codeSnippet: "# Complete local lifecycle\nWorking Tree -> [git add] -> Staging Index -> [git commit] -> Local HEAD (.git)",
        presenterNotes: "Point out that the staging area is what gives Git its immense power and precision compared to older systems like SVN."
      },
      {
        slideNumber: 4,
        title: "Everyday Core Git Commands",
        subtitle: "The Essential Terminal Toolkit",
        content: [
          "`git init`: Initializes a brand new local repository",
          "`git status`: Displays modified, staged, and untracked files in real time",
          "`git add <file>` / `git add .`: Stages changes for the next snapshot",
          "`git commit -m 'message'`: Permanently seals staged files into a commit object",
          "`git log --oneline --graph`: Visualizes commit history graph"
        ],
        codeSnippet: "$ git init my-awesome-app\n$ git add .\n$ git commit -m \"feat: initialize core authentication module\"\n$ git log --oneline",
        presenterNotes: "Walk through typing each command live. Emphasize running git status frequently to stay grounded."
      },
      {
        slideNumber: 5,
        title: "Branching & Switching Isolated Workflows",
        subtitle: "Zero-Cost Branches and Parallel Feature Development",
        content: [
          "A Git branch is simply a lightweight 41-byte pointer referencing a commit hash",
          "Creating or deleting a branch takes less than 1 millisecond",
          "Modern syntax: `git switch -c feature/login` (or legacy `git checkout -b`)",
          "Allows developers to build experimental features in complete isolation from production"
        ],
        codeSnippet: "# Create and switch to new branch\ngit switch -c feature/dark-mode\n\n# List all local and remote branches\ngit branch -a",
        presenterNotes: "Explain that branching in Git is completely different from older tools where branching copied the entire folder on disk."
      },
      {
        slideNumber: 6,
        title: "Merging & Demystifying Merge Conflicts",
        subtitle: "How Git Integrates Code and Resolves Collisions",
        content: [
          "Fast-Forward Merge: Moves the base pointer forward when no divergent commits exist",
          "3-Way Recursive Merge: Creates a dedicated merge commit with two parents when branches diverge",
          "Merge Conflicts: Occur when the same lines in the same file are edited differently across branches",
          "Conflict Markers: Git safely pauses and embeds `<<<<<<< HEAD`, `=======`, and `>>>>>>>`"
        ],
        codeSnippet: "<<<<<<< HEAD (Current Main Branch)\nconst API_URL = \"https://api.production.com\";\n=======\nconst API_URL = \"https://api.v2.staging.com\";\n>>>>>>> feature/api-upgrade (Incoming)",
        presenterNotes: "Demonstrate resolving a conflict in VS Code. Emphasize that conflicts are not bugs, but Git safely requesting human judgment."
      },
      {
        slideNumber: 7,
        title: "GitHub Cloud Collaboration & Pull Requests",
        subtitle: "Global Open Source & Team Code Reviews",
        content: [
          "Connecting to remotes: `git remote add origin <url>` and `git push -u origin main`",
          "Forks: Personal server-side copies for contributing to external repositories",
          "Pull Requests (PRs): Structured discussions with automated CI checks, diff viewers, and approvals",
          "Branch Protection Rules: Safeguarding `main` against direct pushes and broken builds"
        ],
        codeSnippet: "$ git push -u origin feature/payment-gateway\n# Open Pull Request on GitHub -> Request Reviews -> Automated CI Tests -> Merge",
        presenterNotes: "Highlight that Pull Requests are the universal currency of the open-source software world."
      },
      {
        slideNumber: 8,
        title: "GitLab Enterprise & CI/CD Pipelines",
        subtitle: "Complete Single-Platform DevOps Automation",
        content: [
          "GitLab integrates repository hosting with built-in Container Registry and CI/CD",
          "Configured via `.gitlab-ci.yml` at the repository root",
          "Pipeline Stages: Automated `build`, `test`, `security-scan`, and `deploy`",
          "GitLab Runners: Isolated Docker environments executing automated testing suites"
        ],
        codeSnippet: "# .gitlab-ci.yml\nstages:\n  - test\n  - deploy\n\nunit_tests:\n  stage: test\n  image: node:20\n  script:\n    - npm test",
        presenterNotes: "Explain how automated CI/CD prevents broken code from ever reaching end users."
      },
      {
        slideNumber: 9,
        title: "Advanced Mastery: Rebase, Stash & Reflog",
        subtitle: "Professional Developer Superpowers",
        content: [
          "`git stash`: Temporarily shelves dirty working changes to switch tasks cleanly",
          "`git rebase -i`: Clean up and squash messy commit history before opening PRs",
          "`git cherry-pick`: Copy a specific commit diff onto another branch",
          "`git reflog`: The ultimate safety net — recovers deleted branches and undone commits"
        ],
        codeSnippet: "$ git stash\n$ git switch hotfix\n$ git switch main\n$ git stash pop\n$ git reflog # Find lost commit hashes!",
        presenterNotes: "Conclude by reassuring students that almost nothing in Git is lost if they understand git reflog."
      }
    ]
  },
  {
    id: "git-fundamentals",
    title: "Git Fundamentals & Architecture",
    category: "Git",
    badge: "Core Topic",
    slidesCount: 18,
    fileType: "PPTX / PDF",
    fileSize: "4.8 MB",
    downloadFileName: "01_Git_Fundamentals_Seminar.pptx",
    description: "Introduction to distributed version control, the internal object model (Blobs, Trees, Commits), staging workflow, and repository initialization.",
    topics: ["Distributed VCS", "Three Trees Architecture", "Staging Area", "Commit Objects", "SHA-1 Hashes"],
    slides: [
      {
        slideNumber: 1,
        title: "Git Fundamentals & Internal Architecture",
        subtitle: "College Technical Seminar Series",
        content: [
          "Understanding why Linus Torvalds created Git in 2005",
          "Centralized (SVN, CVS) vs Distributed Version Control Systems (Git, Mercurial)",
          "Every developer has the complete repository history locally on their machine",
          "Fast cryptographic verification with content-addressable storage"
        ],
        codeSnippet: "$ git --version\ngit version 2.45.0",
        presenterNotes: "Welcome the audience. Emphasize that Git is not just a backup tool—it is a snapshot-based filesystem designed for blazing speed and offline capability."
      },
      {
        slideNumber: 2,
        title: "The Three States of Git",
        subtitle: "Working Directory, Staging Area (Index), and Repository (HEAD)",
        content: [
          "1. Working Directory: Your physical local files where you code",
          "2. Staging Area (Index): A binary file (.git/index) formatting the next snapshot",
          "3. Repository (.git): Permanent database storing all verified commit objects"
        ],
        codeSnippet: "# Lifecycle flow\nWorking Directory -> [git add] -> Staging Area -> [git commit] -> Local Repository (.git)",
        presenterNotes: "Clarify the difference between saving a file (Ctrl+S) and staging a change in Git. The staging area is what makes Git unique and powerful."
      },
      {
        slideNumber: 3,
        title: "Initializing & Configuring Git",
        subtitle: "First-time setup for every software engineer",
        content: [
          "Initialize an empty local repo with `git init`",
          "Set global identity parameters (`user.name`, `user.email`)",
          "Inspect `.git` hidden directory contents: `objects`, `refs`, `HEAD`, `config`"
        ],
        codeSnippet: "git config --global user.name \"Alex Kumar\"\ngit config --global user.email \"alex@example.com\"\ngit init my-project",
        presenterNotes: "Show that git config creates ~/.gitconfig. Point out that commits without proper email linkage won't attribute to GitHub profiles."
      },
      {
        slideNumber: 4,
        title: "The Anatomy of a Git Commit",
        subtitle: "Snapshots, not file diffs",
        content: [
          "Traditional VCS stores delta differences; Git stores complete file snapshots",
          "Unmodified files are represented as pointers to existing blob objects (zero storage waste)",
          "Each commit stores: Tree pointer, Author, Committer, Timestamp, Parent Hash, and Message"
        ],
        codeSnippet: "commit 8f3c8a9 (HEAD -> main)\nAuthor: Alex Kumar <alex@example.com>\nDate:   Today\n\n    feat: implement student authentication controller",
        presenterNotes: "Highlight that Git commit hashes are immutable. If any bit in any file changes, the 40-character SHA-1/SHA-256 hash changes completely."
      },
      {
        slideNumber: 5,
        title: "Essential Everyday Git Commands",
        subtitle: "The core developer toolkit",
        content: [
          "`git status`: Real-time inspection of your working tree",
          "`git add <file>`: Stage specific changes or `git add .` for all",
          "`git commit -m \"msg\"`: Create a permanent immutable snapshot",
          "`git log --oneline --graph`: Visualize commit history graphically"
        ],
        codeSnippet: "$ git status\nOn branch main\nChanges to be committed:\n  new file:   src/App.jsx\n\n$ git commit -m \"feat: initialize core components\"",
        presenterNotes: "Encourage students to run `git status` frequently. It is the compass of the Git terminal."
      }
    ]
  },
  {
    id: "branching-merging",
    title: "Branching & Merging Deep Dive",
    category: "Git",
    badge: "Hands-on",
    slidesCount: 22,
    fileType: "PPTX / PDF",
    fileSize: "6.2 MB",
    downloadFileName: "02_Branching_and_Merging.pptx",
    description: "Master Git pointers, isolated feature development, Fast-Forward merges, 3-way recursive merges, and resolving merge conflicts cleanly.",
    topics: ["Git Pointers", "git switch & checkout", "Fast-Forward Merge", "3-Way Merge", "Merge Conflicts", "Conflict Markers"],
    slides: [
      {
        slideNumber: 1,
        title: "Branching & Merging Deep Dive",
        subtitle: "Cheap, instant, isolated development environments",
        content: [
          "In Git, a branch is merely a 41-byte text file containing a 40-character commit hash",
          "Creating a branch takes ~0.001 milliseconds with zero storage overhead",
          "Enables isolated feature work, hotfixes, and parallel team workflows"
        ],
        codeSnippet: "$ cat .git/refs/heads/main\n7b4e9f821a86bc90e9d9972301f2e148ab095c10",
        presenterNotes: "Dispel the myth that creating a branch copies the whole project. It's just moving a pointer!"
      },
      {
        slideNumber: 2,
        title: "Creating & Switching Branches",
        subtitle: "Modern commands: git switch vs git checkout",
        content: [
          "Legacy command: `git checkout -b <branch>`",
          "Modern recommended command: `git switch -c <branch>`",
          "Listing branches: `git branch -a` (shows local and remote-tracking branches)"
        ],
        codeSnippet: "# Create and switch to new feature branch\ngit switch -c feature/payment-gateway\n\n# Switch back to main\ngit switch main",
        presenterNotes: "Explain why Git introduced `git switch` and `git restore` in v2.23 to separate branch management from file modification."
      },
      {
        slideNumber: 3,
        title: "Fast-Forward vs 3-Way Merge",
        subtitle: "How Git integrates branch histories",
        content: [
          "Fast-Forward Merge: When `main` hasn't received new commits since branch creation, Git simply slides the `main` pointer forward",
          "3-Way Merge: When both `main` and `feature` have diverged, Git finds the Common Ancestor and creates a dedicated Merge Commit with 2 parents"
        ],
        codeSnippet: "# Merging feature branch into main\ngit switch main\ngit merge feature/payment-gateway",
        presenterNotes: "Draw two commit lines on whiteboard or point out how the commit graph merges back together."
      },
      {
        slideNumber: 4,
        title: "Demystifying Merge Conflicts",
        subtitle: "Why they happen and how to resolve them confidently",
        content: [
          "Conflicts occur when two branches modify the EXACT SAME line of code differently",
          "Git pauses the merge and writes conflict markers directly into the affected files",
          "Developer resolves conflict by editing the markers, staging, and completing the commit"
        ],
        codeSnippet: "<<<<<<< HEAD (Current Change - main)\nconst API_BASE_URL = \"https://api.v2.domain.com\";\n=======\nconst API_BASE_URL = \"https://api.v3.domain.com\";\n>>>>>>> feature/api-update (Incoming Change)",
        presenterNotes: "Show the conflict marker syntax: <<<<<<<, =======, >>>>>>>. Emphasize that conflicts are a normal part of team collaboration, not an error to fear."
      }
    ]
  },
  {
    id: "github-workflows",
    title: "GitHub Workflows & Pull Requests",
    category: "GitHub",
    badge: "Collaboration",
    slidesCount: 24,
    fileType: "PPTX / PDF",
    fileSize: "5.5 MB",
    downloadFileName: "03_GitHub_Workflows_and_PRs.pptx",
    description: "Learn remote collaboration, upstream tracking, creating Pull Requests, conducting code reviews, branch protection rules, and GitHub Issues.",
    topics: ["Remotes & Origin", "Forks & Clones", "Pull Request Lifecycle", "Code Reviews", "Branch Protection", "GitHub Issues"],
    slides: [
      {
        slideNumber: 1,
        title: "Collaborative Git with GitHub",
        subtitle: "From Local Repositories to Global Software Teams",
        content: [
          "GitHub is a cloud platform providing hosting, code review, issue tracking, and CI/CD",
          "Remote Repositories: Connecting local git with `git remote add origin <url>`",
          "Secure authentication with SSH keys and Personal Access Tokens (PAT)"
        ],
        codeSnippet: "git remote add origin git@github.com:username/seminar-repo.git\ngit branch -M main\ngit push -u origin main",
        presenterNotes: "Point out that `git push -u origin main` sets upstream tracking so subsequent pushes only require `git push`."
      },
      {
        slideNumber: 2,
        title: "The Anatomy of a Pull Request (PR)",
        subtitle: "The gold standard for code review",
        content: [
          "A PR asks maintainers to review, test, and merge your branch into their target branch",
          "Key components: Title, Description, Associated Issue (#12), CI test status, File Diffs",
          "Inline commenting, suggestions with 1-click apply, and approval workflows"
        ],
        codeSnippet: "1. git switch -c feat/quiz-timer\n2. # write code & commit\n3. git push origin feat/quiz-timer\n4. Open PR on GitHub -> Request Reviewers",
        presenterNotes: "Show how PR descriptions should explain the 'Why' behind code changes, not just the 'What'."
      },
      {
        slideNumber: 3,
        title: "Branch Protection & Code Quality Rules",
        subtitle: "Ensuring stable, production-ready codebases",
        content: [
          "Require at least 1 or 2 approving reviews before merge",
          "Require status checks to pass (automated unit tests, linters, security scans)",
          "Require linear history or squashed commits",
          "Prevent force pushes (`git push -f`) and accidental branch deletion on `main`"
        ],
        codeSnippet: "GitHub Settings -> Branches -> Add branch ruleset -> Protect 'main'",
        presenterNotes: "Demonstrate why branch protection prevents accidental bugs from hitting production."
      }
    ]
  },
  {
    id: "gitlab-devops",
    title: "GitLab CI/CD & Enterprise DevOps",
    category: "GitLab",
    badge: "Enterprise",
    slidesCount: 20,
    fileType: "PPTX / PDF",
    fileSize: "7.1 MB",
    downloadFileName: "04_GitLab_CICD_DevOps.pptx",
    description: "Explore GitLab single-platform DevOps, `.gitlab-ci.yml` pipeline syntax, automated testing stages, GitLab Runners, and container deployments.",
    topics: [".gitlab-ci.yml", "Pipeline Stages", "GitLab Runners", "Artifacts & Caching", "Docker Deployments", "Merge Requests"],
    slides: [
      {
        slideNumber: 1,
        title: "GitLab: Complete DevOps Platform",
        subtitle: "From Idea to Production in a Single Application",
        content: [
          "GitLab combines Git repository management with built-in CI/CD, Container Registry, and Security Scanners",
          "Differences between GitHub Actions (YAML workflows) and GitLab CI/CD (`.gitlab-ci.yml`)",
          "Self-hosted enterprise options vs GitLab.com Cloud"
        ],
        codeSnippet: "# .gitlab-ci.yml at repository root\nstages:\n  - build\n  - test\n  - deploy",
        presenterNotes: "Explain the DevOps lifecycle: Plan -> Create -> Verify -> Package -> Secure -> Release -> Configure -> Monitor."
      },
      {
        slideNumber: 2,
        title: "Crafting a GitLab CI/CD Pipeline",
        subtitle: "Automated test execution on every push",
        content: [
          "`stages`: Defines execution sequence (e.g. build, test, deploy)",
          "`job`: Unit of work executed inside an isolated container by a GitLab Runner",
          "`artifacts`: Passing build outputs (e.g. `dist/`) between subsequent jobs"
        ],
        codeSnippet: "test_quiz_suite:\n  stage: test\n  image: node:20-alpine\n  script:\n    - npm ci\n    - npm test\n  rules:\n    - if: $CI_PIPELINE_SOURCE == 'merge_request_event'",
        presenterNotes: "Show how a single failing test prevents the Merge Request from being merged."
      }
    ]
  },
  {
    id: "advanced-git",
    title: "Advanced Git: Rebase, Stash & Recovery",
    category: "Git",
    badge: "Advanced",
    slidesCount: 16,
    fileType: "PPTX / PDF",
    fileSize: "5.1 MB",
    downloadFileName: "05_Advanced_Git_Rebase_Stash.pptx",
    description: "Deep dive into interactive rebasing (`rebase -i`), squashing commits, `git cherry-pick`, `git stash`, and repository disaster recovery with `git reflog`.",
    topics: ["Interactive Rebase", "Squashing Commits", "Cherry Pick", "git stash & pop", "git reflog (Safety Net)", "Reset vs Revert"],
    slides: [
      {
        slideNumber: 1,
        title: "Interactive Rebasing (`git rebase -i`)",
        subtitle: "Crafting a clean, readable project history",
        content: [
          "Linear history vs branching tree: When to rebase and when to merge",
          "Golden Rule of Rebasing: NEVER rebase public shared branches",
          "Commands: `pick`, `reword`, `edit`, `squash`, `fixup`, `drop`"
        ],
        codeSnippet: "# Rebase the last 3 local commits before opening a PR\ngit rebase -i HEAD~3\n\n# in editor:\npick a1b2c3d feat: add quiz scoreboard\nsquash e4f5g6h fix typo in score\nfixup 7i8j9k0 lint cleanup",
        presenterNotes: "Explain how squashing 10 messy 'wip' commits into 1 clean commit makes code reviews 10x faster."
      },
      {
        slideNumber: 2,
        title: "Git Reflog: Your Undo Button for Everything",
        subtitle: "Never lose a commit, even after `git reset --hard`",
        content: [
          "Git logs every change to HEAD inside the Reference Log (`.git/logs/HEAD`)",
          "Even 'deleted' commits remain in Git's object database for 30-90 days until garbage collection",
          "Recover lost branches and commits in seconds"
        ],
        codeSnippet: "$ git reflog\n8f3c8a9 HEAD@{0}: reset: moving to HEAD~2\n3a1b4c5 HEAD@{1}: commit: important presentation code\n\n# Recover the lost commit!\n$ git reset --hard 3a1b4c5",
        presenterNotes: "Emphasize that you almost cannot permanently lose committed code in Git if you know `git reflog`."
      }
    ]
  },
  {
    id: "open-source-guide",
    title: "Open Source & Industry Git Standards",
    category: "GitHub",
    badge: "Industry",
    slidesCount: 15,
    fileType: "PPTX / PDF",
    fileSize: "4.2 MB",
    downloadFileName: "06_OpenSource_and_BestPractices.pptx",
    description: "Learn how to contribute to major open-source projects on GitHub, maintain clean `.gitignore` configs, follow Conventional Commits, and write semantic tags.",
    topics: ["Fork & Upstream Sync", "Conventional Commits", ".gitignore Mastery", "Semantic Versioning (SemVer)", "README & License"],
    slides: [
      {
        slideNumber: 1,
        title: "Contributing to Open Source on GitHub",
        subtitle: "How to make your first meaningful PR to real-world projects",
        content: [
          "1. Fork the upstream repository to your account",
          "2. Clone your fork locally and configure upstream remote",
          "3. Create a dedicated feature branch",
          "4. Keep your fork synchronized with `git pull upstream main`",
          "5. Submit PR with clear documentation and test coverage"
        ],
        codeSnippet: "git remote add upstream https://github.com/facebook/react.git\ngit fetch upstream\ngit merge upstream/main",
        presenterNotes: "Encourage students to look for 'good-first-issue' tags on GitHub repositories."
      },
      {
        slideNumber: 2,
        title: "Conventional Commit Standard",
        subtitle: "Industry standard for automated changelogs",
        content: [
          "`feat:` A new feature for the user",
          "`fix:` A bug fix",
          "`docs:` Documentation only changes",
          "`refactor:` Code change that neither fixes a bug nor adds a feature",
          "`test:` Adding or updating automated tests"
        ],
        codeSnippet: "feat(quiz): add audio fanfare on winning team reveal\nfix(timer): prevent countdown overflow when paused\ndocs(readme): add installation guide for Node v24",
        presenterNotes: "Show how tools like Semantic Release read conventional commits to automatically release new version tags."
      }
    ]
  }
];
