# CosmosPro - configurador do Claude Desktop (modo third-party) para Windows
# Uso (PowerShell aberto como administrador)
#
# Este arquivo e um modelo: a rota que o serve preenche os campos entre chaves duplas.
# Mantenha o texto so em ASCII: o PowerShell 5.1 nao le acentos de forma confiavel pelo irm.

& {
  $GatewayUrl     = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('aHR0cHM6Ly9icjEtYXBpLmNvc21vc3Byby5kZXY='))
  $GitHubClientId = 'Ov23lipjTybgT8SBSGWm'
  $RunId          = '01m9zsma17mqmr9pbtycazxv1z'
  $ReportUrl      = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('aHR0cHM6Ly9jb3Ntb3Nwcm8uZGV2L2NsYXVkZS1kZXNrdG9wL3JlbGF0b3Jpbw=='))
  $LookupUrl      = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String('aHR0cHM6Ly9jb3Ntb3Nwcm8uZGV2L2NsYXVkZS1kZXNrdG9wL2dhdGV3YXk='))
  $KeyHash        = $null

  $ErrorActionPreference = "Stop"

  # Conta ao painel como a instalacao terminou, com o hash SHA-256 da chave (nunca a chave), pra saber de quem foi.
  # Se o aviso falhar, a instalacao segue igual.
  function Send-Report([string]$Outcome, [hashtable]$Details = @{}) {
    try {
      $Details.powershell = $PSVersionTable.PSVersion.ToString()
      $Details.windows = [Environment]::OSVersion.Version.ToString()
      $body = [ordered]@{ run = $RunId; outcome = $Outcome; key_hash = $KeyHash; details = $Details }
      Invoke-RestMethod -Method Post -Uri $ReportUrl -ContentType "application/json" -Body (ConvertTo-Json -InputObject $body -Compress -Depth 4) -TimeoutSec 5 -UseBasicParsing | Out-Null
    } catch { }
  }

  function Get-KeyHash([string]$Value) {
    $sha = [System.Security.Cryptography.SHA256]::Create()
    try {
      -join ($sha.ComputeHash([System.Text.Encoding]::UTF8.GetBytes($Value)) | ForEach-Object { $_.ToString("x2") })
    } finally {
      $sha.Dispose()
    }
  }

  Write-Host ""
  Write-Host "CosmosPro - Configurador do Claude Desktop" -ForegroundColor Magenta
  Write-Host ""

  $ApiKey = "$env:COSMOS_KEY".Trim()
  if (-not $ApiKey.StartsWith("sk-cosmos-")) {
    Write-Host 'Chave nao encontrada.' -ForegroundColor Red
    Send-Report "missing_key"
    return
  }
  $KeyHash = Get-KeyHash $ApiKey

  # O endereco vem da propria chave: um comando copiado antes de o cliente mudar de gateway continua certo.
  # Se o painel nao responder, fica o endereco que veio no link.
  $GatewayFromKey = $false
  try {
    $lookup = Invoke-RestMethod -Method Post -Uri $LookupUrl -ContentType "application/json" -Body (ConvertTo-Json -InputObject @{ key_hash = $KeyHash } -Compress) -TimeoutSec 10 -UseBasicParsing
    if ($lookup.gateway_url) {
      $GatewayUrl = [string]$lookup.gateway_url
      $GatewayFromKey = $true
    }
  } catch {
    $status = 0
    if ($_.Exception.Response) { $status = [int]$_.Exception.Response.StatusCode }
    if ($status -eq 404) {
      Write-Host "Esta chave nao existe ou foi revogada. Copie a chave ativa no painel e rode o comando de novo." -ForegroundColor Red
      Send-Report "unknown_key"
      return
    }
    Write-Host "Aviso: nao deu pra confirmar o gateway da chave, usando o endereco do link." -ForegroundColor Yellow
  }

  # Conectores: GitHub embutido (login do proprio cliente) + Firebase local (precisa do Node.js)
  $servers = @()
  if ($GitHubClientId) {
    $servers += [ordered]@{ name = "GitHub"; server = "github"; clientId = $GitHubClientId }
  }
  $npx = (Get-Command npx.cmd -ErrorAction SilentlyContinue).Source
  if ($npx) {
    $servers += [ordered]@{ name = "Firebase"; transport = "stdio"; command = $npx; args = @("-y", "firebase-tools@latest", "mcp") }
  } else {
    Write-Host "Aviso: Node.js nao encontrado, o conector do Firebase foi pulado." -ForegroundColor Yellow
    Write-Host "Instale o Node.js LTS (https://nodejs.org) e rode o comando de novo se quiser o Firebase." -ForegroundColor Yellow
  }

  $key = "HKCU:\SOFTWARE\Policies\Claude"
  try {
    New-Item -Path $key -Force | Out-Null
    $values = [ordered]@{
      inferenceProvider            = "gateway"
      inferenceGatewayBaseUrl      = $GatewayUrl
      inferenceGatewayApiKey       = $ApiKey
      # Abre direto na CosmosPro, sem a tela de login, mesmo em quem ja entrou com a conta do claude.ai
      # neste computador: sem isso o app continua abrindo na conta. O Claude Desktop 4.16336.0 ou mais novo
      # le deploymentMode; as versoes anteriores leem disableDeploymentModeChooser.
      deploymentMode               = "3p"
      disableDeploymentModeChooser = "true"
      # Libera o assistente de importacao do claude.ai e mostra o aviso de importar ao abrir um chat novo
      claudeAiImport               = '{"enabled":true,"bannerBehavior":"show"}'
      # Liga o navegador embutido do Cowork e do Code, que no modo third-party vem desligado. Como esta
      # configuracao e gerenciada, o usuario nao consegue ligar ele pela janela de configuracao do app.
      builtinBrowserEnabled        = "true"
      # Libera todos os sites. Sem esta lista, o modo third-party recusa abrir qualquer pagina e deixa os comandos
      # do Cowork sem internet: "As configuracoes de rede da sua organizacao bloqueiam este site".
      coworkEgressAllowedHosts     = '["*"]'
      # Em todo modelo que oferece contexto de 1M, o seletor mostra so a opcao de 1M.
      modelPrefer1mContext         = "true"
      # Os modelos do seletor, com o nome certinho, no lugar dos que o gateway lista (como os cursor-claude-*).
      # O primeiro e o padrao. O tier faz os apelidos (sonnet, opus...) e o Auto mode acharem o modelo.
      inferenceModels              = '[{"name":"claude-sonnet-5-5","labelOverride":"Claude Sonnet 5.5","anthropicFamilyTier":"sonnet","supports1m":true},{"name":"claude-opus-5-5","labelOverride":"Claude Opus 5.5","anthropicFamilyTier":"opus","supports1m":true},{"name":"claude-fable-5-2","labelOverride":"Claude Fable 5.2","anthropicFamilyTier":"fable","supports1m":true},{"name":"claude-haiku-5-5","labelOverride":"Claude Haiku 5.5","anthropicFamilyTier":"haiku","supports1m":true}]'
      # Carrega as extensoes de desktop (.mcpb) ja instaladas. No modo third-party o app nao instala novas.
      isDesktopExtensionEnabled    = "true"
      # Deixa o usuario adicionar plugins e marketplaces, e ja traz os dois marketplaces publicos da Anthropic
      # em Personalizar > Plugins > Descobrir. O expectedName recusa o marketplace se o nome dele mudar.
      userPluginMarketplacesEnabled = "true"
      userPluginUploadsEnabled     = "true"
      allowedPluginMarketplaces    = '[{"source":"github","repo":"anthropics/knowledge-work-plugins","expectedName":"knowledge-work-plugins"},{"source":"github","repo":"anthropics/claude-plugins-official","expectedName":"claude-plugins-official"}]'
    }
    foreach ($name in $values.Keys) {
      New-ItemProperty -Path $key -Name $name -Value $values[$name] -PropertyType String -Force | Out-Null
    }
    if ($servers.Count -gt 0) {
      $mcpJson = ConvertTo-Json -InputObject $servers -Depth 6 -Compress
      New-ItemProperty -Path $key -Name "managedMcpServers" -Value $mcpJson -PropertyType String -Force | Out-Null
    } else {
      Remove-ItemProperty -Path $key -Name "managedMcpServers" -ErrorAction SilentlyContinue
    }
  } catch {
    Write-Host "Sem permissao pra gravar a configuracao." -ForegroundColor Red
    Write-Host "Abra o PowerShell como administrador (com a mesma conta do Windows que usa o Claude) e rode de novo." -ForegroundColor Red
    Send-Report "no_permission"
    return
  }

  Remove-Item Env:COSMOS_KEY -ErrorAction SilentlyContinue

  # Uma politica da maquina (HKLM) faz o Claude ignorar por inteiro a configuracao do usuario gravada acima.
  $machine = Get-Item -Path "HKLM:\SOFTWARE\Policies\Claude" -ErrorAction SilentlyContinue
  $machinePolicy = [bool]($machine -and $machine.ValueCount -gt 0)
  if ($machinePolicy) {
    Write-Host "Aviso: este computador tem uma configuracao do Claude gerenciada pela empresa (HKLM)." -ForegroundColor Yellow
    Write-Host "Enquanto ela existir, o Claude Desktop ignora a configuracao que acabamos de gravar." -ForegroundColor Yellow
  }

  # Liga a autocompactacao em 500 mil tokens nas sessoes do Claude Code. Ela nao tem chave na configuracao do app:
  # fica no settings.json do usuario, que a aba Code do app e o terminal leem. O que mais estiver nele continua,
  # e um arquivo que nao da pra ler fica como esta.
  try {
    $configDir = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { Join-Path $env:USERPROFILE ".claude" }
    $settingsFile = Join-Path $configDir "settings.json"
    $settings = [pscustomobject]@{}
    if (Test-Path -LiteralPath $settingsFile) {
      $text = [IO.File]::ReadAllText($settingsFile)
      if ($text.Trim()) { $settings = ConvertFrom-Json -InputObject $text }
    }
    if ($settings -isnot [System.Management.Automation.PSCustomObject]) { throw "settings.json" }
    $settings | Add-Member -NotePropertyName "autoCompactEnabled" -NotePropertyValue $true -Force
    $settings | Add-Member -NotePropertyName "autoCompactWindow" -NotePropertyValue 500000 -Force
    $json = ConvertTo-Json -InputObject $settings -Depth 100
    New-Item -ItemType Directory -Force -Path $configDir | Out-Null
    [IO.File]::WriteAllText($settingsFile, $json + "`n", (New-Object System.Text.UTF8Encoding $false))
  } catch {
    Write-Host "Aviso: nao deu pra ligar a autocompactacao em 500 mil tokens. O resto da configuracao foi gravado." -ForegroundColor Yellow
  }

  # Fecha o Claude Desktop pra aplicar na proxima abertura
  $claude = Get-Process -Name "Claude" -ErrorAction SilentlyContinue
  if ($claude) {
    Write-Host "Fechando o Claude Desktop pra aplicar a configuracao..."
    $claude | Stop-Process -Force -ErrorAction SilentlyContinue
  }

  Write-Host ""
  Write-Host "Pronto! Abra o Claude Desktop de novo." -ForegroundColor Green
  Write-Host "Depois:"
  if ($GitHubClientId) {
    Write-Host "  - Customize > Connectors > GitHub > Connect, pra entrar com sua conta do GitHub."
  }
  Write-Host "  - Pra trazer seus chats, projetos e sessoes antigas: clique no aviso de importar que aparece"
  Write-Host "    ao abrir um chat novo, ou va em Settings > Import & export > Import..."
  Write-Host "    e entre na sua conta do claude.ai (Sign in to claude.ai > Authorize > Fetch export)."
  Write-Host ""

  Send-Report "success" @{
    claude_running = [bool]$claude
    node           = [bool]$npx
    github         = [bool]$GitHubClientId
    machine_policy = $machinePolicy
    gateway_from_key = $GatewayFromKey
  }
}