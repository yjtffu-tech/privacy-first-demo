# preview-cleanup.ps1
# Kill every leftover Next.js preview server for this project, including the
# whole child process tree (next dev -> start-server -> postcss).
# Safe to run any time; it only touches this project's dev servers and ports
# 3017-3100. It never kills WorkBuddy's own MCP node processes.
#
# Usage:
#   powershell -ExecutionPolicy Bypass -File scripts/preview-cleanup.ps1

$ErrorActionPreference = 'SilentlyContinue'

# 1. Any process listening on the preview port range 3017-3100
$listeners = Get-NetTCPConnection -State Listen |
    Where-Object { $_.LocalPort -ge 3017 -and $_.LocalPort -le 3100 } |
    Select-Object -ExpandProperty OwningProcess

# 2. Node processes that belong to THIS project's dev server.
#    Match on the project path so WorkBuddy MCP node processes are left alone.
$nextProcs = Get-CimInstance Win32_Process -Filter "name='node.exe'" |
    Where-Object {
        $_.CommandLine -like '*privacy-first*' -and
        ($_.CommandLine -match 'next[\\/]dist[\\/]bin[\\/]next' -or
         $_.CommandLine -match 'start-server\.js' -or
         $_.CommandLine -match 'postcss\.js')
    } |
    Select-Object -ExpandProperty ProcessId

$targets = @($listeners) + @($nextProcs) |
    Where-Object { $_ -and $_ -ne 0 } |
    Sort-Object -Unique

foreach ($procId in $targets) {
    # /T kills the entire process tree, /F forces it. This is the key bit that
    # plain Stop-Process misses (orphaned start-server / postcss children).
    & taskkill /PID $procId /T /F 2>$null | Out-Null
}

Start-Sleep -Milliseconds 400

# Verify nothing is left behind
$leftPorts = @(Get-NetTCPConnection -State Listen |
    Where-Object { $_.LocalPort -ge 3017 -and $_.LocalPort -le 3100 })
$leftProcs = @(Get-CimInstance Win32_Process -Filter "name='node.exe'" |
    Where-Object {
        $_.CommandLine -like '*privacy-first*' -and
        ($_.CommandLine -match 'next[\\/]dist[\\/]bin[\\/]next' -or
         $_.CommandLine -match 'start-server\.js' -or
         $_.CommandLine -match 'postcss\.js')
    })

"cleaned=$($targets.Count) remaining_ports=$($leftPorts.Count) remaining_procs=$($leftProcs.Count)"
if ($leftPorts.Count -gt 0) { $leftPorts | Select-Object LocalPort, OwningProcess | Format-Table -AutoSize | Out-String | Write-Output }
