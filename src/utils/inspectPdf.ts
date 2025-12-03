import { PDFDocument } from 'pdf-lib';

export async function logPdfFields(pdfUrl: string) {
  const existingPdfBytes = await fetch(pdfUrl).then((res) => res.arrayBuffer());
  const pdfDoc = await PDFDocument.load(existingPdfBytes, { ignoreEncryption: true });
  const form = pdfDoc.getForm();
  const fields = form.getFields();

  // This will print all field names/types to the browser console
  // so you can build a mapping JSON.
  // Open DevTools (F12) to see the output.
  // eslint-disable-next-line no-console
  console.log('--- PDF FIELDS FOUND ---');
  fields.forEach((field) => {
    const type = (field as any).constructor.name;
    const name = field.getName();
    // eslint-disable-next-line no-console
    console.log(`${type}: ${name}`);
  });
  // eslint-disable-next-line no-console
  console.log('------------------------');
}




export async function logPdfFields(pdfUrl: string) {
  const existingPdfBytes = await fetch(pdfUrl).then((res) => res.arrayBuffer());
  const pdfDoc = await PDFDocument.load(existingPdfBytes, { ignoreEncryption: true });
  const form = pdfDoc.getForm();
  const fields = form.getFields();

  // This will print all field names/types to the browser console
  // so you can build a mapping JSON.
  // Open DevTools (F12) to see the output.
  // eslint-disable-next-line no-console
  console.log('--- PDF FIELDS FOUND ---');
  fields.forEach((field) => {
    const type = (field as any).constructor.name;
    const name = field.getName();
    // eslint-disable-next-line no-console
    console.log(`${type}: ${name}`);
  });
  // eslint-disable-next-line no-console
  console.log('------------------------');
}


