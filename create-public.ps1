# ============================================
# Create Production Public Folder Structure
# ============================================

Write-Host "Creating VMR Homes public structure..." -ForegroundColor Cyan

$folders = @(
    "public",

    "public/logo",

    "public/images",
    "public/images/hero",
    "public/images/about",
    "public/images/services",
    "public/images/portfolio",
    "public/images/gallery",
    "public/images/before-after",

    "public/videos",

    "public/icons"
)

foreach ($folder in $folders) {
    if (!(Test-Path $folder)) {
        New-Item -ItemType Directory -Force -Path $folder | Out-Null
        Write-Host "Created: $folder" -ForegroundColor Green
    }
    else {
        Write-Host "Already exists: $folder" -ForegroundColor Yellow
    }
}

Write-Host ""
Write-Host "VMR Homes public folder created successfully!" -ForegroundColor Green
