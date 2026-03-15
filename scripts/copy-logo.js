const fs = require('fs');
const path = require('path');

const userHome = process.env.USERPROFILE || process.env.HOME;
const srcPath = path.join(
  userHome,
  '.cursor', 'projects', 'c-Users-ARDA-ET-N-Desktop-Projeler-osman', 'assets',
  'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_1-6bb095b2-0bbe-419f-9c19-263b7ea48c5d.png'
);
const destDir = path.join(__dirname, '..', 'public', 'images');
const destPath = path.join(destDir, 'logo.png');
const faviconPath = path.join(__dirname, '..', 'public', 'favicon.png');

if (!fs.existsSync(srcPath)) {
  console.error('Logo bulunamadı:', srcPath);
  process.exit(1);
}
fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(srcPath, destPath);
fs.copyFileSync(srcPath, faviconPath);
console.log('Logo kopyalandı: public/images/logo.png ve public/favicon.png');
