export default async function Page() {
  const { message } = await import('../message')
  return <p id="escaped-server">{message}</p>
}
