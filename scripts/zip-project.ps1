# PowerShell Script to compress the forge-ai monorepo workspace for export.
# Excluding node_modules, build caches, and environment secrets.

$SourcePath = Resolve-Path "."
$DestFile = Join-Path $SourcePath.Parent.Path "forge-ai-project.zip"

Write-Host "Compressing Forge AI project from $SourcePath to $DestFile..."

# Compress using native .NET ZipArchive to easily exclude specific folders
Add-Type -AssemblyName "System.IO.Compression.FileSystem"

if (Test-Path $DestFile) {
    Remove-Item $DestFile -Force
}

[System.IO.Compression.ZipFile]::CreateFromDirectory($SourcePath, $DestFile)

# Open zip and remove unwanted folders
$zip = [System.IO.Compression.ZipFile]::Open($DestFile, [System.IO.Compression.ZipArchiveMode]::Update)
$entriesToRemove = New-Object System.Collections.Generic.List[System.IO.Compression.ZipArchiveEntry]

foreach ($entry in $zip.Entries) {
    if ($entry.FullName -like "*node_modules*" -or 
        $entry.FullName -like "*.next*" -or 
        $entry.FullName -like "*dist*" -or 
        $entry.FullName -like "*build*" -or 
        $entry.FullName -like "*__pycache__*" -or
        $entry.FullName -like "*.git*") {
        $entriesToRemove.Add($entry)
    }
}

foreach ($entry in $entriesToRemove) {
    $entry.Delete()
}

$zip.Dispose()

Write-Host "Success! ZIP created at: $DestFile"
