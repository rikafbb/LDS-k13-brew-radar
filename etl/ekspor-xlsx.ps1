param(
    [Parameter(Mandatory)][string]$Workbook,
    [Parameter(Mandatory)][string]$OutputCsv
)
Add-Type -AssemblyName System.IO.Compression.FileSystem
$archive = [IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $Workbook).Path)
function Read-WorkbookEntry([string]$Name) {
    $reader = [IO.StreamReader]::new($archive.GetEntry($Name).Open())
    try { $reader.ReadToEnd() } finally { $reader.Dispose() }
}
try {
    [xml]$stringsXml = Read-WorkbookEntry 'xl/sharedStrings.xml'
    $strings = @($stringsXml.DocumentElement.ChildNodes | ForEach-Object { $_.InnerText })
    $sheet = Read-WorkbookEntry 'xl/worksheets/sheet1.xml'
    $writer = [IO.StreamWriter]::new([IO.Path]::GetFullPath($OutputCsv))
    try {
        foreach ($row in [regex]::Matches($sheet, '<row\b[^>]*>.*?</row>')) {
            $cells = [regex]::Matches($sheet.Substring($row.Index,$row.Length), '<c\b([^>]*)>\s*<v>([^<]*)</v>\s*</c>')
            if ($cells.Count -ne 11) { throw "Expected 11 cells in row at XML offset $($row.Index)" }
            $fields = for ($i = 0; $i -lt 11; $i++) {
                $value = $cells[$i].Groups[2].Value
                if ($cells[$i].Groups[1].Value -match '\bt="s"') { $value = $strings[[int]$value] }
                '"' + $value.Replace('"','""') + '"'
            }
            $writer.WriteLine(($fields -join ','))
        }
    } finally { $writer.Dispose() }
} finally { $archive.Dispose() }
