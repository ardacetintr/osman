const fs = require('fs');
const path = require('path');

const userHome = process.env.USERPROFILE || process.env.HOME;
const assetsDir = path.join(userHome, '.cursor', 'projects', 'c-Users-ARDA-ET-N-Desktop-Projeler-osman', 'assets');
const destDir = path.join(__dirname, '..', 'public', 'images', 'translators');

// translatorNumber: 1-6, filename: exact asset filename
function copyTranslatorPhoto(translatorNumber, assetFilename) {
  const srcPath = path.join(assetsDir, assetFilename);
  const ext = path.extname(assetFilename) || '.png';
  const destPath = path.join(destDir, `translator-${translatorNumber}${ext}`);
  if (!fs.existsSync(srcPath)) {
    console.error('Bulunamadı:', srcPath);
    return false;
  }
  fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(srcPath, destPath);
  console.log(`translator-${translatorNumber} kopyalandı.`);
  return true;
}

// 1. kişi: Arda Çetin
copyTranslatorPhoto(1, 'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_Gemini_Generated_Image_ussq13ussq13ussq-f1ae35a4-ff29-41d1-a7dc-cf36733c76fb.png');
// 2. kişi: Aslı Kırış
copyTranslatorPhoto(2, 'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_Gemini_Generated_Image_zb8t2fzb8t2fzb8t-46f7b614-43c3-43a0-b25d-bcb399cbfee4.png');
// 3. kişi: Emir ÖZEROĞLU
copyTranslatorPhoto(3, 'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_Gemini_Generated_Image_3cevvd3cevvd3cev-9f83dfdd-35b9-4a51-b9a3-3c3ee9ad94d7.png');
// 4. kişi: Elif Naz ŞIK
copyTranslatorPhoto(4, 'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_Gemini_Generated_Image_os13n6os13n6os13__1_-102f9b51-7bf0-4cca-ae22-48bef027b4a8.png');
// 5. kişi: Hazar ATEŞ
copyTranslatorPhoto(5, 'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_Gemini_Generated_Image_wxhabbwxhabbwxha-c806d8b7-e41d-43f4-af4e-d6ecb2c8c817.png');
// 6. kişi: Eyşan ÇOLAK
copyTranslatorPhoto(6, 'c__Users_ARDA__ET_N_AppData_Roaming_Cursor_User_workspaceStorage_2234f626d2abc9568bbe5519fe9dfccc_images_Gemini_Generated_Image_ukq14nukq14nukq1-9ec5bc22-85bf-4740-acbe-3415c54d098d.png');
