const fs = require('fs');
const path = require('path');

const userHome = process.env.USERPROFILE || process.env.HOME;
const srcPath = path.join(
  userHome,
  '.cursor', 'projects', 'c-Users-ARDA-ET-N-Desktop-Projeler-osman', 'assets',
  'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_WhatsApp_Image_2026-03-15_at_23.49.19-6e876bf5-78ac-4774-bb23-ff28e6878fba.png'
);
const destPath = path.join(__dirname, '..', 'public', 'images', 'ekibimize-katilin.png');

if (!fs.existsSync(srcPath)) {
  console.error('Görsel bulunamadı:', srcPath);
  process.exit(1);
}
fs.mkdirSync(path.dirname(destPath), { recursive: true });
fs.copyFileSync(srcPath, destPath);
console.log('Görsel kopyalandı: public/images/ekibimize-katilin.png');
