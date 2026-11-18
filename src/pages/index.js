import Head from '@docusaurus/Head'
import Link from '@docusaurus/Link'
import Layout from '@theme/Layout'
import { useEffect } from 'react'
import ServerStatus from '../components/ServerStatus'
import styles from './index.module.css'

/**
 * The front page: a "Servers" heading with links to the docs and GitHub, then
 * one card per server from servers.js. Adding a server means adding data, not
 * editing this page.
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
      <div className={styles.backdrop} aria-hidden="true" />
      <main className={`tw-container tw-mx-auto tw-px-6 ${styles.page}`}>
        <header className={styles.header}>
          <h1 className={styles.title}>Servers</h1>
          <div className={styles.actions}>
            <Link to="/docs/" className="tw-btn tw-btn-primary tw-normal-case">
              Read the docs
            </Link>
            <Link href="https://github.com/coxfordnetwork" className={`tw-btn tw-btn-ghost tw-normal-case ${styles.ghost}`}>
              GitHub
            </Link>
          </div>
        </header>

        <section className={styles.servers}>
          <ServerStatus />
        </section>
      </main>
    </Layout>
  )
}

export default Home
