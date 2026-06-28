# ============================================
# VMR Homes Project Structure Generator
# ============================================

Write-Host "Creating VMR Homes folder structure..." -ForegroundColor Cyan

# Root folders
$folders = @(
    "src/assets/images",
    "src/assets/videos",
    "src/assets/logo",
    "src/assets/icons",

    "src/components/common",
    "src/components/layout",
    "src/components/home",
    "src/components/services",
    "src/components/portfolio",
    "src/components/gallery",
    "src/components/testimonials",
    "src/components/contact",

    "src/pages",

    "src/layouts",
    "src/routes",

    "src/data",
    "src/hooks",
    "src/styles",
    "src/utils"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Force -Path $folder | Out-Null
    Write-Host "Created: $folder"
}

# Create page files
$pageFiles = @(
    "src/pages/Home.jsx",
    "src/pages/About.jsx",
    "src/pages/Services.jsx",
    "src/pages/Portfolio.jsx",
    "src/pages/Gallery.jsx",
    "src/pages/Testimonials.jsx",
    "src/pages/Contact.jsx",
    "src/pages/NotFound.jsx"
)

foreach ($file in $pageFiles) {
    @"
export default function $([System.IO.Path]::GetFileNameWithoutExtension($file))() {
    return (
        <div className="container mx-auto py-20 text-center">
            <h1 className="text-5xl font-bold">
                $([System.IO.Path]::GetFileNameWithoutExtension($file))
            </h1>
        </div>
    );
}
"@ | Set-Content $file

    Write-Host "Created: $file"
}

# Create layout files
@"
export default function MainLayout({ children }) {
    return (
        <>
            {children}
        </>
    );
}
"@ | Set-Content "src/layouts/MainLayout.jsx"

@"
export default function AppRoutes() {
    return null;
}
"@ | Set-Content "src/routes/AppRoutes.jsx"

Write-Host ""
Write-Host "Project structure created successfully!" -ForegroundColor Green
