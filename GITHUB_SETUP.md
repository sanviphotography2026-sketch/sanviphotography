# Changing GitHub Account for This Repository

## Step 1: Update Git User Configuration

### For this repository only (recommended):
```bash
git config user.name "YourNewGitHubUsername"
git config user.email "yournewemail@example.com"
```

### For all repositories globally:
```bash
git config --global user.name "YourNewGitHubUsername"
git config --global user.email "yournewemail@example.com"
```

## Step 2: Choose Authentication Method

### Option A: Using Personal Access Token (HTTPS) - Recommended for beginners

1. **Create a Personal Access Token on GitHub:**
   - Go to GitHub.com → Settings → Developer settings → Personal access tokens → Tokens (classic)
   - Click "Generate new token (classic)"
   - Give it a name (e.g., "adiport-project")
   - Select scopes: `repo` (full control of private repositories)
   - Click "Generate token"
   - **COPY THE TOKEN** (you won't see it again!)

2. **Add remote repository:**
   ```bash
   git remote add origin https://github.com/YourNewUsername/adiport.git
   ```

3. **When pushing, use the token as password:**
   - Username: YourNewGitHubUsername
   - Password: [paste your personal access token]

### Option B: Using SSH Keys (More secure, one-time setup)

1. **Generate SSH key (if you don't have one for this account):**
   ```bash
   ssh-keygen -t ed25519 -C "yournewemail@example.com"
   ```
   - Press Enter to accept default location
   - Enter a passphrase (optional but recommended)

2. **Add SSH key to GitHub:**
   - Copy your public key: `cat ~/.ssh/id_ed25519.pub`
   - Go to GitHub.com → Settings → SSH and GPG keys → New SSH key
   - Paste the key and save

3. **Add remote with SSH:**
   ```bash
   git remote add origin git@github.com:YourNewUsername/adiport.git
   ```

## Step 3: Initialize and Push (if not already done)

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit"

# Push to GitHub
git push -u origin main
# or if your default branch is master:
git push -u origin master
```

## Step 4: Update Existing Remote (if already connected)

If you already have a remote configured:
```bash
# Remove old remote
git remote remove origin

# Add new remote
git remote add origin https://github.com/YourNewUsername/adiport.git
# or for SSH:
git remote add origin git@github.com:YourNewUsername/adiport.git

# Verify
git remote -v
```

## Troubleshooting

### If you get authentication errors:
- For HTTPS: Make sure you're using a Personal Access Token, not your password
- For SSH: Test connection with `ssh -T git@github.com`

### If you need to change credentials in Windows:
- Go to Control Panel → Credential Manager → Windows Credentials
- Find `git:https://github.com` and remove it
- Next time you push, enter new credentials

### Clear cached credentials:
```bash
git config --global --unset credential.helper
```

