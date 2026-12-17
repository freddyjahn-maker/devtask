param(
  [Parameter(Mandatory=$true)][string]$Name,
  [ValidateSet('pending','running','completed','failed','blocked','reset','connected')][string]$Status,
  [ValidateSet('requirement','orchestrator','agent','subagent','human','system')][string]$Type = 'agent',
  [string]$Detail = '',
  [string]$Requirement = '',
  [int]$Port = 4173
)

$body = @{
  name = $Name
  status = $Status
  type = $Type
  detail = $Detail
  requirement = $Requirement
} | ConvertTo-Json -Compress

Invoke-RestMethod -Method Post -Uri "http://127.0.0.1:$Port/api/events" -ContentType 'application/json' -Body $body | Out-Null
