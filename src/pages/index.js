import Head from '@docusaurus/Head'
import Layout from '@theme/Layout'
import { useEffect } from 'react'
import ServerStatus from '../components/ServerStatus'
import styles from './index.module.css'

/**
 * The front page: a "Servers" heading, then one card per server from
 * servers.js. Adding a server means adding data, not editing this page.
 */
function Home() {
  // Line the navbar up with the page column while on the homepage, and give it
  // back its full width when leaving (the navbar persists across pages).
  useEffect(() => {
    const inner = document.querySelector('.navbar__inner')
    inner?.classList.add(styles.navInner)
    return () => inner?.classList.remove(styles.navInner)
  }, [])

  return (
    <Layout>
      <Head>
        <title>coxford.net</title>
      </Head>
      <main className={`tw-container tw-mx-auto tw-px-6 ${styles.page}`}>
        <header className={styles.header}>
          <h1 className={styles.title}>Servers</h1>
        </header>

        <section className={styles.servers}>
          <ServerStatus />
        </section>
      </main>
    </Layout>
  )
}

export default Home
