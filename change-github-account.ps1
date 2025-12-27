# PowerShell script to change GitHub account for this repository
# Run this script in PowerShell: .\change-github-account.ps1

Write-Host "=== Changing GitHub Account Configuration ===" -ForegroundColor Cyan
Write-Host ""

# Get new account details
$newUsername = Read-Host "Enter your NEW GitHub username"
$newEmail = Read-Host "Enter your NEW GitHub email"

# Update Git config for this repository
Write-Host "Updating Git configuration..." -ForegroundColor Yellow
git config user.name "$newUsername"
git config user.email "$newEmail"

Write-Host ""
Write-Host "✓ Git user configuration updated!" -ForegroundColor Green
Write-Host "  Name: $newUsername" -ForegroundColor Gray
Write-Host "  Email: $newEmail" -ForegroundColor Gray
Write-Host ""

# Check for existing remote
$remoteExists = git remote get-url origin 2>$null
if ($remoteExists) {
    Write-Host "Current remote URL: $remoteExists" -ForegroundColor Yellow
    $changeRemote = Read-Host "Do you want to change the remote URL? (y/n)"
    if ($changeRemote -eq "y" -or $changeRemote -eq "Y") {
        $newRepoName = Read-Host "Enter repository name (or press Enter to keep 'adiport')"
        if ([string]::IsNullOrWhiteSpace($newRepoName)) {
            $newRepoName = "adiport"
        }
        git remote set-url origin "https://github.com/$newUsername/$newRepoName.git"
        Write-Host "✓ Remote URL updated!" -ForegroundColor Green
    }
} else {
    Write-Host "No remote configured yet." -ForegroundColor Yellow
    $addRemote = Read-Host "Do you want to add a remote repository? (y/n)"
    if ($addRemote -eq "y" -or $addRemote -eq "Y") {
        $newRepoName = Read-Host "Enter repository name (or press Enter to use 'adiport')"
        if ([string]::IsNullOrWhiteSpace($newRepoName)) {
            $newRepoName = "adiport"
        }
        git remote add origin "https://github.com/$newUsername/$newRepoName.git"
        Write-Host "✓ Remote repository added!" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "=== Next Steps ===" -ForegroundColor Cyan
Write-Host "1. Create the repository on GitHub.com (if not already created)" -ForegroundColor White
Write-Host "2. Set up authentication:" -ForegroundColor White
Write-Host "   - Option A: Use Personal Access Token (see GITHUB_SETUP.md)" -ForegroundColor Gray
Write-Host "   - Option B: Use SSH keys (see GITHUB_SETUP.md)" -ForegroundColor Gray
Write-Host "3. Push your code:" -ForegroundColor White
Write-Host "   git add ." -ForegroundColor Gray
Write-Host "   git commit -m 'Initial commit'" -ForegroundColor Gray
Write-Host "   git push -u origin master" -ForegroundColor Gray
Write-Host ""

