export default async function handler(req, res) {
  await res.revalidate('/redirect')
  res.end('revalidated')
}
