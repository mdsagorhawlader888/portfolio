@echo off
cd /d "%~dp0"
echo === 1. Pushing updates to GitHub ===
git add .
git commit -m "Update portfolio"
git push origin main

echo.
echo === 2. Deploying live to Cloudflare Pages ===
call npx wrangler pages deploy . --project-name sagor-portfolio --branch main --commit-dirty=true

echo.
echo Done! Live at: https://sagor-portfolio.pages.dev/
pause
