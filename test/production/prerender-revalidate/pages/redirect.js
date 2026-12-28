import { existsSync } from 'node:fs'

export async function getStaticProps({ revalidateReason }) {
  if (revalidateReason === 'on-demand') {
    if (existsSync('redirect-not-found')) {
      return { notFound: true, revalidate: 60 }
    }
    return {
      redirect: { destination: '/named', permanent: false },
      revalidate: 60,
    }
  }

  return { props: {}, revalidate: 60 }
}

export default function Page() {
  return <p>Original page</p>
}
