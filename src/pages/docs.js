import Head from '@docusaurus/Head'
import { Redirect } from '@docusaurus/router'

/**
 * /docs/ has no page of its own (the homepage lists the servers), so old links
 * and anyone typing the address go to the homepage. The meta refresh covers
 * the static HTML before the app loads.
 */
export default function DocsIndex() {
  return (
    <>
      <Head>
        <meta httpEquiv="refresh" content="0; url=/" />
      </Head>
      <Redirect to="/" />
    </>
  )
}
