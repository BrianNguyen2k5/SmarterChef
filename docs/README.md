
## Github

- [Repository](https://github.com/khnhg05/smarterchef)

- **Git clone repos**

```bash
git clone https://github.com/khnhg05/smarterchef.git
```

or

```bash
gh repo clone khnhg05/smarterchef
```

- **Pull latest changes**
```bash
git pull origin main
```

```bash
gh repo clone khnhg05/smarterchef
```

- **Pull latest changes**
```bash
git pull origin main
```

- **Push changes**
```bash
git add .
git commit -m "Your commit message"
git push
```

- **Create a new branch**
```bash
git checkout -b new-feature-branch
```

- **Switch to an existing branch**
```bash
git checkout branch_name
```

- **Merge changes from a branch another branch**
```bash
git checkout branchA #if you are not already on branchA
git merge branchB

# if there are conflicts, resolve them in your code editor, then: 
git add .
git commit -m "Resolved merge conflicts"
git push

# if you want to cancel the merge
git merge --abort
```
- **Delete a branch**
```bash
git branch -d branch_name
```

- **View commit history**
```bash
git log --oneline
```
- **Fetch code from remote**: This updates your local repository with the latest changes from the remote repository without merging them into your current branch.

```bash
git fetch origin
```

- **Rebase your branch**: This applies your changes on top of the latest changes from the main branch, keeping a cleaner commit history.

```bash
git rebase origin/main
```

---

## NextJS
- **Install package of framework**
```bash
npm install next react react-dom
```

- **Install dependencies**
```bash
cd frontend
npm install
```

- **Install React NextJS**
```bash
npx create-next-app@latest frontend

# setup options:

# - Choose a name for your app (e.g., "frontend")
# - Select a template (e.g., "JavaScript" or "TypeScript")
# - Choose a package manager (npm or yarn)
# - Select a CSS framework (optional, e.g., Tailwind CSS)
# - Choose a database (optional, e.g., SQLite, PostgreSQL)
# - Enable experimental features (optional)
```

- **Run the development server**
```bash
npm run dev
```

