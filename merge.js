// import PDFMerger from 'pdf-merger-js';


// const mergePdfs = async (p1, p2) => {
//   const merger = new PDFMerger();

//   await merger.add(p1);
//   await merger.add(p2);

//   await merger.save('public/merged.pdf');
// };

// export default mergePdfs;

import PDFMerger from 'pdf-merger-js';
import path from 'path';

const mergePdfs = async (p1, p2) => {
  const merger = new PDFMerger();

  await merger.add(p1);
  await merger.add(p2);

  // Generate unique file name
  const timestamp = Date.now();
  const outputPath = path.join('public', `merged_${timestamp}.pdf`);

  await merger.save(outputPath);

  return `merged_${timestamp}.pdf`; // return file name so we can send it in response
};

export default mergePdfs;



