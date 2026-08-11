/**
 * 30 High-Quality, Verified Seminar Quiz Questions
 * Topics covered:
 * - Git Fundamentals & Architecture
 * - Everyday & Advanced Commands
 * - Branching, Merging & Merge Conflicts
 * - Undoing Changes (Reset, Revert, Restore, Stash)
 * - Remote Repositories (Clone, Push, Pull, Fetch)
 * - GitHub Ecosystem (Pull Requests, Forks, Issues, GitHub Actions)
 * - GitLab & DevOps CI/CD Pipelines
 */

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    category: "Git Fundamentals",
    difficulty: "Easy",
    question: "Which command initializes a new Git repository in your current working directory?",
    options: [
      "git start",
      "git init",
      "git create",
      "git repo"
    ],
    correctAnswer: 1,
    explanation: "`git init` creates a hidden `.git` directory in the current folder, containing all metadata, object database, and reference pointers required for Git version control."
  },
  {
    id: 2,
    category: "Git Commands",
    difficulty: "Easy",
    question: "What command stages all modified and newly created files in the current repository for the next commit?",
    options: [
      "git commit -a",
      "git add .",
      "git stage --all-force",
      "git save *"
    ],
    correctAnswer: 1,
    explanation: "`git add .` stages all changes in the current directory and its subdirectories into the staging area (index) ready to be committed."
  },
  {
    id: 3,
    category: "Git Fundamentals",
    difficulty: "Easy",
    question: "What is the primary function of the Git staging area (also known as the Index)?",
    options: [
      "To store committed snapshots permanently on remote servers",
      "To preview and craft the exact snapshot before creating a permanent commit",
      "To automatically compile your application code",
      "To delete untracked temporary files from your disk"
    ],
    correctAnswer: 1,
    explanation: "The staging area allows developers to selectively prepare changes from the working directory into a clean, logical snapshot before committing."
  },
  {
    id: 4,
    category: "Git Commands",
    difficulty: "Easy",
    question: "Which command records a snapshot of the staged changes along with an inline descriptive message?",
    options: [
      "git commit -m \"Your message\"",
      "git push -m \"Your message\"",
      "git record -msg \"Your message\"",
      "git save -m \"Your message\""
    ],
    correctAnswer: 0,
    explanation: "`git commit -m \"...\"` creates a new commit object containing the staged files with author info, timestamp, parent pointer, and the specified commit message."
  },
  {
    id: 5,
    category: "Branching & Merging",
    difficulty: "Medium",
    question: "What does the command `git checkout -b feature-login` accomplish?",
    options: [
      "Deletes the branch named 'feature-login'",
      "Switches to an existing remote branch without downloading it",
      "Creates a new branch named 'feature-login' and immediately switches HEAD to it",
      "Compares 'feature-login' against the main branch"
    ],
    correctAnswer: 2,
    explanation: "`git checkout -b <branch>` is shorthand for creating a new branch (`git branch <branch>`) and pointing HEAD to it (`git checkout <branch>`). In modern Git, `git switch -c feature-login` does the same."
  },
  {
    id: 6,
    category: "Git Commands",
    difficulty: "Easy",
    question: "Which command displays the working tree status, showing staged, unstaged, and untracked files?",
    options: [
      "git diff",
      "git log",
      "git status",
      "git check"
    ],
    correctAnswer: 2,
    explanation: "`git status` provides a real-time summary of the working tree state compared against the index and HEAD commit."
  },
  {
    id: 7,
    category: "Remote & Collaboration",
    difficulty: "Easy",
    question: "What command creates a local copy of an existing remote repository hosted on GitHub or GitLab?",
    options: [
      "git copy <url>",
      "git clone <url>",
      "git fetch-all <url>",
      "git download <url>"
    ],
    correctAnswer: 1,
    explanation: "`git clone` initializes a new local repository, creates remote tracking branches pointing to origin, and checks out the default branch."
  },
  {
    id: 8,
    category: "Remote & Collaboration",
    difficulty: "Medium",
    question: "What is the difference between `git fetch` and `git pull`?",
    options: [
      "`git fetch` deletes local branches; `git pull` restores them",
      "`git fetch` downloads remote changes without merging; `git pull` downloads AND merges them into the current branch",
      "`git fetch` pushes code to GitHub; `git pull` downloads code from GitHub",
      "There is no difference; they are exact aliases"
    ],
    correctAnswer: 1,
    explanation: "`git pull` is essentially `git fetch` followed immediately by `git merge FETCH_HEAD`. `git fetch` is safer because it lets you inspect remote changes before integrating."
  },
  {
    id: 9,
    category: "Remote & Collaboration",
    difficulty: "Easy",
    question: "In Git terminology, what is 'origin' by default?",
    options: [
      "The very first commit in repository history",
      "The default alias/name assigned to the primary remote repository URL",
      "The root folder of your operating system",
      "The author who founded the Git project"
    ],
    correctAnswer: 1,
    explanation: "When you clone a repository or run `git remote add origin <url>`, 'origin' is the conventional shortname for your central upstream repository."
  },
  {
    id: 10,
    category: "Branching & Merging",
    difficulty: "Medium",
    question: "What occurs during a 'Fast-Forward' merge in Git?",
    options: [
      "A new 3-way merge commit is generated with two parent hashes",
      "Git simply moves the target branch pointer forward to match the incoming branch head without creating a merge commit",
      "Git automatically rebases the entire repository onto origin",
      "Git compresses all previous commits into a single zip file"
    ],
    correctAnswer: 1,
    explanation: "When no divergent commits exist on the base branch since the feature branch diverged, Git performs a fast-forward by simply sliding the branch pointer ahead."
  },
  {
    id: 11,
    category: "GitHub & Workflows",
    difficulty: "Easy",
    question: "What is a Pull Request (PR) on GitHub or Merge Request (MR) on GitLab?",
    options: [
      "A command executed exclusively in the command-line terminal",
      "A proposed set of code changes submitted for peer review, discussion, and automated checks before merging",
      "A request to delete someone else's GitHub account",
      "A paid subscription feature for downloading private repos"
    ],
    correctAnswer: 1,
    explanation: "A Pull Request facilitates collaborative code reviews, automated CI test runs, inline comments, and controlled approvals before integrating code into main branches."
  },
  {
    id: 12,
    category: "GitHub & Workflows",
    difficulty: "Easy",
    question: "What is a 'Fork' in the context of GitHub and open-source contribution?",
    options: [
      "A command to split a single commit into two smaller commits",
      "A personal copy of someone else's repository residing entirely in your own GitHub account",
      "A fatal Git error indicating corrupted repository objects",
      "A plugin used to deploy React applications"
    ],
    correctAnswer: 1,
    explanation: "Forking copies a public repository to your GitHub profile, allowing you to freely experiment and create Pull Requests back to the original upstream project."
  },
  {
    id: 13,
    category: "Undoing & Stashing",
    difficulty: "Medium",
    question: "Which command temporarily shelves uncommitted local modifications without committing, leaving a clean working tree?",
    options: [
      "git stash",
      "git freeze",
      "git pause",
      "git archive"
    ],
    correctAnswer: 0,
    explanation: "`git stash` records the current state of the working directory and index on a stack, then resets them back to match the HEAD commit. `git stash pop` restores them later."
  },
  {
    id: 14,
    category: "Git Fundamentals",
    difficulty: "Medium",
    question: "What special file is used to instruct Git to ignore specific untracked files and folders (e.g., node_modules, .env)?",
    options: [
      ".gitconfig",
      ".gitignore",
      "ignore.rules",
      ".gitexclude"
    ],
    correctAnswer: 1,
    explanation: "The `.gitignore` file contains glob patterns matching files and directories that Git should intentionally ignore from tracking."
  },
  {
    id: 15,
    category: "Git Fundamentals",
    difficulty: "Medium",
    question: "In Git internal architecture, what is 'HEAD'?",
    options: [
      "The latest commit on GitHub's remote server",
      "A symbolic pointer referencing the currently checked-out branch or commit in your working directory",
      "The master root password of the Git repository",
      "The top line of a `.gitignore` file"
    ],
    correctAnswer: 1,
    explanation: "`HEAD` is a reference located in `.git/HEAD` that indicates which commit and branch your current working directory is reflecting."
  },
  {
    id: 16,
    category: "Undoing & Stashing",
    difficulty: "Medium",
    question: "What is the safest way to undo a public commit that has already been pushed to a shared remote branch?",
    options: [
      "`git reset --hard HEAD~1` followed by force push",
      "`git revert <commit-hash>` which creates a new inverse commit preserving history",
      "Deleting the repository and re-cloning",
      "`git rm -rf .`"
    ],
    correctAnswer: 1,
    explanation: "`git revert` generates a new commit that records the exact opposite changes of the target commit, making it safe for collaborative repositories without rewriting public history."
  },
  {
    id: 17,
    category: "Branching & Merging",
    difficulty: "Medium",
    question: "When does a Git 'Merge Conflict' occur?",
    options: [
      "When two developers push code with the exact same commit message",
      "When Git cannot automatically resolve competing edits made to the same lines in the same file across merging branches",
      "When the repository exceeds 100 Megabytes in size",
      "When the network connection drops during a clone operation"
    ],
    correctAnswer: 1,
    explanation: "Merge conflicts occur when conflicting modifications exist on identical lines across branches, requiring manual human review to choose which changes to keep."
  },
  {
    id: 18,
    category: "Advanced Git",
    difficulty: "Medium",
    question: "What is the difference between `git merge` and `git rebase`?",
    options: [
      "`git merge` creates a non-linear history with a merge commit; `git rebase` replays your commits onto the tip of another branch for a clean, linear history",
      "`git rebase` only works on GitHub web; `git merge` works in terminal",
      "`git merge` deletes commits; `git rebase` creates backups",
      "There is no difference; both produce the identical commit graph"
    ],
    correctAnswer: 0,
    explanation: "`git rebase` moves or combines a sequence of commits to a new base commit, creating a pristine linear project history, whereas `git merge` retains complete historical branch topology."
  },
  {
    id: 19,
    category: "Git Commands",
    difficulty: "Easy",
    question: "Which command shows the chronological commit history of the repository with hashes and author info?",
    options: [
      "git timeline",
      "git history",
      "git log",
      "git trace"
    ],
    correctAnswer: 2,
    explanation: "`git log` lists commits in reverse chronological order. Flags like `--oneline --graph` provide enhanced graphical visualizations."
  },
  {
    id: 20,
    category: "Advanced Git",
    difficulty: "Medium",
    question: "Which command applies the changes from a single specific commit from another branch into your current branch?",
    options: [
      "git pick-commit <hash>",
      "git cherry-pick <commit-hash>",
      "git patch-apply <hash>",
      "git import-commit <hash>"
    ],
    correctAnswer: 1,
    explanation: "`git cherry-pick <hash>` copies the diff introduced by a specific individual commit and creates a new commit containing those exact changes on the active branch."
  },
  {
    id: 21,
    category: "GitHub & Workflows",
    difficulty: "Medium",
    question: "What file path is used to define automated GitHub Actions CI/CD workflows in a repository?",
    options: [
      ".github/workflows/*.yml (or .yaml)",
      ".actions/ci.config",
      "github-ci.json",
      ".config/github/pipelines.sh"
    ],
    correctAnswer: 0,
    explanation: "GitHub Actions workflows are YAML files placed inside the `.github/workflows/` directory in the root of your repository."
  },
  {
    id: 22,
    category: "GitLab & CI/CD",
    difficulty: "Medium",
    question: "In GitLab, which default configuration file in the repository root defines automated CI/CD pipeline stages and jobs?",
    options: [
      "gitlab-pipeline.json",
      ".gitlab-ci.yml",
      "Dockerfile",
      ".gitlab/devops.yaml"
    ],
    correctAnswer: 1,
    explanation: "GitLab CI/CD uses the `.gitlab-ci.yml` file located at the repository root to configure build, test, and deployment pipeline jobs for GitLab Runners."
  },
  {
    id: 23,
    category: "Git Commands",
    difficulty: "Medium",
    question: "What does the command `git diff` show by default?",
    options: [
      "Changes between your working directory and the staging area (unstaged modifications)",
      "Changes between your latest commit and remote origin",
      "The list of all deleted files across all historical commits",
      "Differences between your operating system and Git version"
    ],
    correctAnswer: 0,
    explanation: "`git diff` shows unstaged modifications in your working directory. To inspect staged changes ready to be committed, use `git diff --staged`."
  },
  {
    id: 24,
    category: "Git Fundamentals",
    difficulty: "Easy",
    question: "What algorithm does Git historically use to generate 40-character unique commit hashes?",
    options: [
      "MD5",
      "SHA-1",
      "AES-256",
      "Base64"
    ],
    correctAnswer: 1,
    explanation: "Git historically hashes objects using SHA-1 (160-bit hash displayed as 40 hexadecimal characters) to guarantee content integrity and addressability."
  },
  {
    id: 25,
    category: "Git Commands",
    difficulty: "Easy",
    question: "Which command updates your local remote-tracking branches and deletes local references to branches that were deleted on the remote?",
    options: [
      "git remote clean",
      "git fetch --prune",
      "git branch -D remote",
      "git pull --purge"
    ],
    correctAnswer: 1,
    explanation: "`git fetch --prune` (or `git fetch -p`) removes stale local tracking references for branches that no longer exist on the remote repository."
  },
  {
    id: 26,
    category: "Undoing & Stashing",
    difficulty: "Medium",
    question: "What is the difference between `git reset --soft` and `git reset --hard`?",
    options: [
      "`--soft` only resets HEAD leaving changes staged; `--hard` resets HEAD, staging index, AND discards working directory changes",
      "`--soft` is for text files; `--hard` is for binary files",
      "`--soft` requires admin privileges; `--hard` works without permission",
      "Both commands are deprecated aliases of `git revert`"
    ],
    correctAnswer: 0,
    explanation: "`git reset --soft HEAD~1` rolls back the commit but leaves your files staged in index. `git reset --hard` destroys uncommitted changes and forces files to match the target commit."
  },
  {
    id: 27,
    category: "Git Fundamentals",
    difficulty: "Easy",
    question: "Which command sets your global Git committer username across all repositories on your computer?",
    options: [
      "git set user.name \"Jane Doe\"",
      "git config --global user.name \"Jane Doe\"",
      "git profile -name \"Jane Doe\"",
      "git auth --name \"Jane Doe\""
    ],
    correctAnswer: 1,
    explanation: "`git config --global user.name \"...\"` configures your author name in `~/.gitconfig` which attaches to all commits you generate."
  },
  {
    id: 28,
    category: "GitHub & Workflows",
    difficulty: "Easy",
    question: "What is the purpose of GitHub Issues?",
    options: [
      "To report syntax errors during code compilation",
      "To track bugs, tasks, feature requests, and agile project discussions in a repository",
      "To permanently block offending contributors",
      "To store database backups"
    ],
    correctAnswer: 1,
    explanation: "GitHub Issues provide an integrated task-tracking system for logging bugs, enhancements, sprint milestones, and community questions."
  },
  {
    id: 29,
    category: "Advanced Git",
    difficulty: "Medium",
    question: "What command creates an annotated, permanent Git Tag to mark a software release (e.g., version 1.0.0)?",
    options: [
      "git mark v1.0.0",
      "git tag -a v1.0.0 -m \"Release 1.0.0\"",
      "git release --create v1.0.0",
      "git version v1.0.0"
    ],
    correctAnswer: 1,
    explanation: "`git tag -a <tagname> -m \"<message>\"` generates an annotated tag object containing tagger metadata, timestamp, GPG signature support, and release notes."
  },
  {
    id: 30,
    category: "Git Commands",
    difficulty: "Easy",
    question: "Which command restores an uncommitted modified file back to the state of the latest commit?",
    options: [
      "git rollback <file>",
      "git restore <file>",
      "git undo <file>",
      "git refresh <file>"
    ],
    correctAnswer: 1,
    explanation: "Introduced in modern Git, `git restore <file>` discards unstaged working tree changes in the specified file, replacing them with the version from index/HEAD."
  }
];

export const QUIZ_CATEGORIES = [
  "Git Fundamentals",
  "Git Commands",
  "Branching & Merging",
  "Undoing & Stashing",
  "Remote & Collaboration",
  "GitHub & Workflows",
  "GitLab & CI/CD",
  "Advanced Git"
];
