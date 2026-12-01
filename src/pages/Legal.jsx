import { useEffect } from 'react'
import { Link } from 'react-router-dom'

// Privacy Policy and Terms for neonfila.com and Stamp (/stamp/).
// Written to match what the site actually does (checked 2026-12-01): no accounts,
// no forms, no cookies, no analytics; Stamp searches run in the browser; hosted
// on GitHub Pages; fonts from Google Fonts and Fontshare; email on Zoho.
// If any of that changes (analytics, a form, a waitlist), update this page first.
// Each app with its own data (Oju) keeps its own policy, linked below.

const UPDATED = '1 December 2026'
const CONTACT = 'contact@neonfila.com'
const OJU_PRIVACY = 'https://ojuapp-19859.web.app/privacy/'
const OJU_TERMS = 'https://ojuapp-19859.web.app/terms/'

const Mail = () => <a href={`mailto:${CONTACT}`}>{CONTACT}</a>

function Privacy() {
  return (
    <>
      <p className="legal-lede">
        This policy explains what happens to your information when you use
        neonfila.com, including Stamp at <a href="/stamp/">neonfila.com/stamp</a>.
        The short version: we don't ask you for anything, we don't use cookies
        or analytics, and Stamp never sends us what you search for.
      </p>

      <h2>1. Who we are</h2>
      <p>
        NeonFila Limited (RC 9949442), a company registered in Nigeria and based
        in Lagos, runs this website and Stamp. We are the data controller under
        the Nigeria Data Protection Act 2023 (NDPA). Contact: <Mail />.
      </p>

      <h2>2. What this policy covers</h2>
      <ul>
        <li><strong>Covered:</strong> neonfila.com and Stamp.</li>
        <li>
          <strong>Our apps with their own policies:</strong> Oju has its own{' '}
          <a href={OJU_PRIVACY} target="_blank" rel="noopener">privacy policy</a>,
          because it handles family location data.
        </li>
        <li>
          <strong>Client websites</strong> we build, such as solafi.ng, belong
          to those companies. Their own policies apply there.
        </li>
      </ul>

      <h2>3. What we collect</h2>
      <ul>
        <li>
          <strong>Nothing you type into Stamp.</strong> Your browser downloads
          the register data and does the search on your own device. Your
          searches are not sent to us or stored by us.
        </li>
        <li>
          <strong>No accounts, forms, cookies, analytics or advertising
          trackers.</strong> We don't build a profile of you.
        </li>
        <li>
          <strong>If you email us,</strong> we receive your email address, your
          message and anything you attach, and use them only to reply and to
          deal with your request.
        </li>
      </ul>

      <h2>4. What our providers see</h2>
      <p>Loading any website means some companies handle basic technical data:</p>
      <ul>
        <li>
          <strong>GitHub</strong> hosts the site (GitHub Pages). Its servers
          receive your IP address, browser type and the pages you request, and
          may keep them in security logs.
        </li>
        <li>
          <strong>Google Fonts</strong> and <strong>Fontshare</strong> serve the
          typefaces, so your browser sends them your IP address and browser
          type when the page loads.
        </li>
        <li>
          <strong>Zoho</strong> hosts our email, so it stores the emails you
          send us.
        </li>
      </ul>
      <p>
        These providers act under their own privacy terms and may process data
        outside Nigeria. We rely on their published safeguards for those
        transfers.
      </p>

      <h2>5. Why we can use it</h2>
      <p>
        Under the NDPA we rely on <strong>legitimate interests</strong> to run
        and secure the website, and on your <strong>request</strong> when you
        email us and expect a reply.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep email correspondence only as long as we need it to deal with
        your request and any follow-up, and delete it within three years of our
        last contact unless the law requires us to keep it longer. Provider
        logs are kept for the providers' own retention periods.
      </p>

      <h2>7. We don't sell data</h2>
      <p>
        We don't sell, rent or trade personal data, and we don't run ads.
      </p>

      <h2>8. Your rights</h2>
      <p>
        You can ask us to show you, correct or delete the personal data we hold
        about you, or object to how we use it, by emailing <Mail />. We'll
        answer within 30 days. If you're not satisfied, you can complain to the
        Nigeria Data Protection Commission (NDPC).
      </p>

      <h2>9. Children</h2>
      <p>
        This website is for adults and isn't aimed at children. We don't
        knowingly collect children's personal data through it.
      </p>

      <h2>10. Changes</h2>
      <p>
        If what we collect changes, for example if we add analytics or a sign-up
        form, we'll update this page first and change the date below.
      </p>
    </>
  )
}

function Terms() {
  return (
    <>
      <p className="legal-lede">
        These terms apply when you use neonfila.com, including Stamp at{' '}
        <a href="/stamp/">neonfila.com/stamp</a>. By using the site you agree
        to them.
      </p>

      <h2>1. Who we are</h2>
      <p>
        The site and Stamp are run by NeonFila Limited (RC 9949442), a company
        registered in Nigeria and based in Lagos. Contact: <Mail />.
      </p>

      <h2>2. Stamp: what it is and isn't</h2>
      <ul>
        <li>
          Stamp shows whether a name appears on public registers published by
          the Federal Competition and Consumer Protection Commission (FCCPC),
          the Central Bank of Nigeria (CBN) and the Securities and Exchange
          Commission (SEC). We copy those lists as published and refresh them
          about once a day.
        </li>
        <li>
          <strong>We are not affiliated with the FCCPC, CBN or SEC.</strong>{' '}
          The regulators' own websites are the official source.
        </li>
        <li>
          The lists can change, be incomplete or contain errors, and our copy
          can be out of date. Our name matching can miss a company listed under
          a different name, or match the wrong one.
        </li>
        <li>
          <strong>A listing is not an endorsement.</strong> It doesn't mean a
          company is safe, solvent or treating customers fairly.
        </li>
        <li>
          <strong>"Not found" doesn't mean a company is illegal or a scam.</strong>{' '}
          It may be listed under another name, regulated by another body, or
          missing from our copy.
        </li>
        <li>
          Stamp is general information, <strong>not financial, legal or
          investment advice</strong>. Check with the regulator directly before
          you send money or make a decision.
        </li>
      </ul>

      <h2>3. Fair use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>attack, overload or try to break the site, or scrape it in a way that harms it;</li>
        <li>
          present a Stamp result as our statement that a person or company has
          done something wrong;
        </li>
        <li>use the site for anything unlawful.</li>
      </ul>

      <h2>4. Our content</h2>
      <p>
        The NeonFila name, logo, site design and text belong to NeonFila
        Limited. The register information comes from public lists published by
        the regulators. You may share links to the site and to Stamp results
        freely.
      </p>

      <h2>5. Our apps and client work</h2>
      <p>
        Apps we publish have their own terms: Oju's are{' '}
        <a href={OJU_TERMS} target="_blank" rel="noopener">here</a>. Client
        websites we build, such as solafi.ng, are run by those companies under
        their own terms.
      </p>

      <h2>6. No warranty</h2>
      <p>
        The site and Stamp are free and provided "as is". We work to keep them
        accurate and available, but we don't promise they will be error-free,
        complete, current or always online.
      </p>

      <h2>7. Liability</h2>
      <p>
        To the extent the law allows, NeonFila Limited is not liable for any
        loss arising from your use of the site or from relying on a Stamp
        result, including loss of money sent to a third party. Nothing in these
        terms limits rights you have under the Federal Competition and Consumer
        Protection Act 2018 or any other law that can't be excluded.
      </p>

      <h2>8. Law</h2>
      <p>
        These terms are governed by the laws of the Federal Republic of
        Nigeria, and the courts of Lagos State have jurisdiction.
      </p>

      <h2>9. Changes</h2>
      <p>
        We may update these terms. The date below shows the current version.
        Questions: <Mail />.
      </p>
    </>
  )
}

const LEGAL = {
  privacy: { title: 'Privacy Policy', Body: Privacy },
  terms: { title: 'Terms of Service', Body: Terms },
}

export default function Legal({ kind }) {
  const { title, Body } = LEGAL[kind]
  useEffect(() => {
    const before = document.title
    document.title = `${title} · NeonFila`
    return () => { document.title = before }
  }, [title])
  return (
    <main className="legal" id="main">
      <p className="legal-kicker">NeonFila Limited</p>
      <h1>{title}</h1>
      <Body />
      <p className="legal-updated">Last updated {UPDATED}.</p>
      <p className="legal-back"><Link to="/">← Back to the studio</Link></p>
    </main>
  )
}
