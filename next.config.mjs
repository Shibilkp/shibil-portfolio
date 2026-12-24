// STATIC_PREVIEW=1 builds plain HTML files. Vercel does not need it.
const preview = process.env.STATIC_PREVIEW === "1";

export default preview
  ? { output: "export", images: { unoptimized: true } }
  : { poweredByHeader: false };
