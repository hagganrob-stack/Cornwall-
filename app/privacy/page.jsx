import Link from 'next/link';
import InfoPage from '../../components/InfoPage';
import { CONTACT_EMAIL } from '../../lib/site';

export const metadata = { alternates: { canonical: '/privacy/' }, title: 'Privacy', description: 'What One Week in Cornwall does with your information: no accounts, no tracking, no advertising cookies, and a holiday plan that stays in your own browser.' };

export default function Privacy() {
  return (
    <InfoPage title="Privacy" lastChecked="2026-12-31">
      <p>You can use everything on this site without telling us who you are. There are no accounts, no adverts and no visitor tracking, and we don’t set any cookies.</p>
      <p>One Week in Cornwall is run by Rob, who is responsible for any personal information described here.</p>

      <h2>Your week stays with you</h2>
      <p>The places, dates and choices you save in <Link href="/my-week/">My week</Link> are kept in your own browser, on your own device. We can’t see them. To delete them, remove the places from your plan or clear this site’s data in your browser settings.</p>
      <p>If you share your plan, the link itself contains it. Anyone who has the link can see the places, dates and base you chose, so only send it to people you’re happy to share those with.</p>

      <h2>Your location</h2>
      <p>The <Link href="/raining/">rainy-day finder</Link> has a “Use my location” button. If you press it and your browser asks your permission, your position is used on your device to pick the nearest town. It isn’t sent to us or saved.</p>

      <h2>What other companies receive</h2>
      <ul>
        <li><strong>Hosting.</strong> The site runs on Vercel. Like any web host, it receives your IP address, the page you asked for and basic details about your browser, so it can send you the page and protect the site from abuse. We rely on our legitimate interest in running a safe, working website. Vercel is a US company, so this information may be handled outside the UK. See <a href="https://vercel.com/legal/privacy-notice" rel="noopener" target="_blank">Vercel’s privacy notice</a>.</li>
        <li><strong>Maps.</strong> Street maps are loaded from OpenStreetMap when they appear on a page. Its servers receive your IP address, basic browser details and the area of the map you’re looking at. See the <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener" target="_blank">OpenStreetMap Foundation’s privacy policy</a>.</li>
      </ul>
      <p>Weather, photos and fonts come through our own site, so the services behind them don’t receive anything about you.</p>

      <h2>If you email us</h2>
      <p>We use your address and message to reply and to fix whatever you’ve told us about. We don’t add you to a mailing list or pass your details on, and we delete messages once we no longer need them.</p>

      <h2>Links to other sites</h2>
      <p>We link to places’ own websites, Google Maps, the RNLI and others. Once you follow a link, that site’s own privacy policy applies.</p>

      <h2>Your rights</h2>
      <p>Under UK data protection law you can ask for a copy of any personal information we hold about you, ask us to correct or delete it, or object to how it’s used. {CONTACT_EMAIL ? <>Email <a href={`mailto:${CONTACT_EMAIL}?subject=Privacy`}>{CONTACT_EMAIL}</a>.</> : <>Our contact address is being set up and will appear here.</>} If you’re not happy with our answer, you can <a href="https://ico.org.uk/make-a-complaint/" rel="noopener" target="_blank">complain to the Information Commissioner’s Office</a>.</p>

      <h2>If this changes</h2>
      <p>If we start measuring visits, adding affiliate links or using another service that handles your information, we’ll update this page first, and ask your permission where the law says we should.</p>
    </InfoPage>
  );
}
