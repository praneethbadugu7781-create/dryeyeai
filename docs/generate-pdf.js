const path = require("path");
const puppeteer = require("puppeteer");

(async () => {
  const htmlPath = path.join(__dirname, "DryEye-AI-Hackathon-Presentation.html");
  const pdfPath = path.join(__dirname, "DryEye-AI-Hackathon-Presentation.pdf");
  const fileUrl = "file:///" + htmlPath.replace(/\\/g, "/");

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(fileUrl, { waitUntil: "networkidle0" });
  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
    margin: { top: "12mm", bottom: "12mm", left: "14mm", right: "14mm" },
  });
  await browser.close();
  console.log("PDF created:", pdfPath);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
