import { Link } from 'react-router'
import { usePageTitle } from '../../lib/usePageTitle'
import Contact from './Contact'
import TextPage from './TextPage'

export default function PrivacyPage() {
  usePageTitle('Privacy policy')
  return (
    <TextPage title="Privacy policy" intro="What the Nearest Surveyor website and app store, who sees it and how to have it deleted. Last updated 23 December 2026.">
      <section>
        <h2>Your account</h2>
        <p>We store your name, your e-mail address, when you signed up and when you last signed in. Your password is stored only in a scrambled form (a hash) that cannot be turned back into the password.</p>
        <p>An account whose e-mail address is not confirmed is deleted after about 7 days.</p>
      </section>
      <section>
        <h2>Your surveyor listing</h2>
        <p>If you add a listing, or an administrator adds one for you, we store your name, phone number, address, postcode and its map position, the areas you cover, and the days and times you work.</p>
        <ul>
          <li>Signed-in people who search see your name, phone number, the first half of your postcode, your areas, your days and times, and how far away you are.</li>
          <li>Your street address, full postcode and e-mail address are shown only to you and to our administrators, who check listings.</li>
          <li>Until it is approved, or while you are marked as not available, your listing does not appear in search.</li>
        </ul>
      </section>
      <section>
        <h2>Your searches</h2>
        <p>We do not keep a history of your searches. Our server remembers recently searched places and their position for a while, without noting who searched for them. To answer a search, it sends:</p>
        <ul>
          <li>postcodes, including the postcode of a listing, to <a href="https://postcodes.io" rel="noreferrer">postcodes.io</a> to find them on the map;</li>
          <li>addresses to <a href="https://nominatim.org" rel="noreferrer">Nominatim</a>, the search service of OpenStreetMap;</li>
          <li>the map position of the place and of the surveyors nearby to a routing service (<a href="https://project-osrm.org" rel="noreferrer">OSRM</a>) that works out the driving distance.</li>
        </ul>
        <p>These requests come from our server and do not contain your name, e-mail address or internet address. What you type is passed on as it is, so do not enter more than the place.</p>
      </section>
      <section>
        <h2>Why we use your data, and who handles it for us</h2>
        <p>We use your data only to run this service: to sign you in, to show surveyors to people who look for one, and to keep the service safe. We do not sell it and do not use it for advertising.</p>
        <p>Our database and website are kept by our hosting provider, Hostinger. Our e-mails are sent through Google (Gmail). They may process data outside the United Kingdom.</p>
      </section>
      <section>
        <h2>E-mails</h2>
        <p>We send a 6-digit code when you sign up or forget your password, and a message when your listing is approved or needs a change. Codes work for 15 minutes, are stored only in scrambled form and are removed after about a day.</p>
      </section>
      <section>
        <h2>Cookie and browser storage</h2>
        <p>We set one cookie, sf_refresh. It keeps you signed in for up to 30 days and is removed when you sign out. There are no advertising or analytics cookies.</p>
        <p>Until you close the tab, your browser also keeps an unfinished e-mail confirmation and unsaved changes to your listing.</p>
      </section>
      <section>
        <h2>Protection against misuse</h2>
        <p>To limit repeated attempts, the server counts requests by internet address, e-mail address or account. These counts are kept in memory for up to an hour and are not written to the database.</p>
      </section>
      <section>
        <h2>Changing and deleting your data</h2>
        <p>You can change your name on the <Link to="/account">Account</Link> page and your listing under <Link to="/listing">My listing</Link>. Deleting your account removes your account, sign-ins, codes and listing from our database at once. Copies in backups disappear when those backups expire. <Link to="/delete-account">How to delete your account</Link></p>
      </section>
      <section>
        <h2>Your rights</h2>
        <p>Under UK data protection law you can ask us for a copy of your data, have it corrected or deleted, or object to how we use it. This also applies if you are listed as a surveyor without having an account. If you are not satisfied with our answer, you can complain to the <a href="https://ico.org.uk/make-a-complaint/" rel="noreferrer">Information Commissioner’s Office</a>.</p>
      </section>
      <Contact />
    </TextPage>
  )
}
