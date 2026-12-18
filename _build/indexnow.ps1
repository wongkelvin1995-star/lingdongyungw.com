# 上线后运行：把 sitemap 中的全部 URL 通过 IndexNow 通知 Bing 等搜索引擎。
# 用法：powershell -File _build\indexnow.ps1
# 前提：网站已部署，且 https://lingdongyungw.com/<key>.txt 可以公开访问。
$root = Split-Path $PSScriptRoot -Parent
$key = (Get-ChildItem -Path $root -Filter '*.txt' | Where-Object { $_.BaseName -match '^[0-9a-f]{32}$' } | Select-Object -First 1).BaseName
if (-not $key) { throw '找不到 IndexNow 密钥文件，请先运行 node _build/build.mjs' }
$urls = Get-Content (Join-Path $PSScriptRoot 'urls.txt') | Where-Object { $_ }
$body = @{ host = 'lingdongyungw.com'; key = $key; keyLocation = "https://lingdongyungw.com/$key.txt"; urlList = @($urls) } | ConvertTo-Json
$resp = Invoke-WebRequest -Uri 'https://api.indexnow.org/indexnow' -Method Post -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($body)) -UseBasicParsing
"已提交 $($urls.Count) 个 URL，HTTP $($resp.StatusCode)（200 或 202 表示已接收）"
