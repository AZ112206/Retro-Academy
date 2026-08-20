import fs from 'fs';
import { execFileSync } from 'child_process';
import path from 'path';

const cwd = process.cwd();
const files = [
  {
    src: 'C:/Users/AlexZ/.cursor/projects/c-Users-AlexZ-OneDrive-Desktop-Startups-Retro-Academy/assets/c__Users_AlexZ_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_Screenshot_2026-08-06_121508-7e6d4f82-9c43-42f7-a1cd-01b23ed3ecf9.png',
    dst: path.join(cwd, 'tmp-map-compare/user-left-121508.png'),
  },
  {
    src: 'C:/Users/AlexZ/.cursor/projects/c-Users-AlexZ-OneDrive-Desktop-Startups-Retro-Academy/assets/c__Users_AlexZ_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_Screenshot_2026-08-06_084914-96bf49bd-d0cb-47e8-9ced-38ef809992e4.png',
    dst: path.join(cwd, 'tmp-map-compare/user-right-084914.png'),
  },
  {
    src: path.join(cwd, 'tmp-map-compare/side-by-side-full.png'),
    dst: path.join(cwd, 'tmp-map-compare/side-by-side-decoded.png'),
  },
];

const ps = `
Add-Type -AssemblyName System.Drawing
$files = @'
${JSON.stringify(files)}
'@ | ConvertFrom-Json
foreach ($f in $files) {
  $img = [System.Drawing.Image]::FromFile($f.src)
  Write-Host ($img.Width.ToString() + 'x' + $img.Height.ToString() + ' -> ' + $f.dst)
  $img.Save($f.dst, [System.Drawing.Imaging.ImageFormat]::Png)
  $img.Dispose()
}
`;

const scriptPath = path.join(cwd, 'tmp-map-compare/_decode.ps1');
fs.writeFileSync(scriptPath, ps);
execFileSync('powershell', ['-NoProfile', '-File', scriptPath], { stdio: 'inherit' });
