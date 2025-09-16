const express = require('express');
const path = require('path');
const multer = require('multer');
const mergePdfs = require('./merge').default;

const app = express();
const upload = multer({ dest: 'uploads/' });
app.use('/static', express.static('public'))


app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'templates/index.html'));
});

// app.post('/merge', upload.array('pdfs', 10), async (req, res) => {
//   const files = req.files.map(file => file.path);

//   if (files.length >= 2) {
//     await mergePdfs(files[0], files[1]);
//     res.redirect(`/public/merged.pdf`);
//   } else {
//     res.status(400).send('Upload at least 2 PDFs');
//   }
// });

app.post('/merge', upload.array('pdfs', 10), async (req, res) => {
  const files = req.files.map(file => file.path);

  if (files.length >= 2) {
    const mergedFileName = await mergePdfs(files[0], files[1]);
    res.redirect(`/static/${mergedFileName}`);
  } else {
    res.status(400).send('Upload at least 2 PDFs');
  }
});


const port = process.env.PORT || 3000; // Render gives you PORT automatically

app.listen(port, () => {
  console.log(`✅ Server running on port ${port}`);
});
