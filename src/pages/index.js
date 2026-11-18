import Head from '@docusaurus/Head'
import Layout from '@theme/Layout'
import ServerStatus from '../components/ServerStatus'
import styles from './index.module.css'

/**
 * The front page: a "Servers" heading, then one card per server from
 * servers.js. Adding a server means adding data, not editing this page.
 */
function Home() {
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
