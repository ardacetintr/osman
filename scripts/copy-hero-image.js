const fs = require('fs');
const path = require('path');

const userHome = process.env.USERPROFILE || process.env.HOME;
const srcPath = path.join(
  userHome,
  '.cursor', 'projects', 'c-Users-ARDA-ET-N-Desktop-Projeler-osman',
  'assets',
  'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_Gemini_Generated_Image_v2gxytv2gxytv2gx-18612a7d-2d9f-46eb-98b1-3c2ee088794c.png'
);
const destPath = path.join(__dirname, '..', 'public', 'images', 'hero-bg.png');

if (!fs.existsSync(srcPath)) {
  console.error('Kaynak resim bulunamadı:', srcPath);
  process.exit(1);
}
fs.mkdirSync(path.dirname(destPath), { recursive: true });
fs.copyFileSync(srcPath, destPath);
console.log('Resim kopyalandı: public/images/hero-bg.png');
