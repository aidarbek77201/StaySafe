// First, so the window token getters are there before any bundle is evaluated.
import { initMemberAuth, setTokens } from '@wix/origami-auth'
import { mountPage } from '@wix/origami-site/browser'
import { PagesContext } from '@wix/origami-system-components/Page'
import { pagesContext, pages, popups, seoUriByPageId } from 'virtual:origami-site'

const clientId = import.meta.env.VITE_WIX_CLIENT_ID
const siteId = import.meta.env.VITE_WIX_METASITE_ID

// Wix's site-members service owns the session and hands every token to setTokens, which origami-auth gives to every
// bundle and to the cookie the server reads.
const beforeMount = () => initMemberAuth({ clientId, siteId })

// The props of src/global/pagesContext, around the page only: Page reads them under its own.
const wrapPage = page => <PagesContext.Provider value={pagesContext}>{page}</PagesContext.Provider>

mountPage(document.getElementById('root'), { pages, popups, seoUriByPageId, beforeMount, siteId, clientId, setTokens, wrapPage })
