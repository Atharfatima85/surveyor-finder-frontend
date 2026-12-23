import { Link } from 'react-router'
import { usePageTitle } from '../../lib/usePageTitle'
import Contact from './Contact'
import TextPage from './TextPage'

export default function DeleteAccountPage() {
  usePageTitle('Delete your account')
  return (
    <TextPage title="Delete your Nearest Surveyor account" intro="You can delete your account yourself at any time. It happens at once.">
      <section>
        <h2>How to do it</h2>
        <ol>
          <li><Link to="/account">Open the Account page</Link> and sign in if you are asked to.</li>
          <li>Choose “Delete my account” at the bottom of the page.</li>
          <li>Enter your password and confirm.</li>
        </ol>
        <p>Forgotten your password? <Link to="/forgot-password">Choose a new one</Link> first.</p>
      </section>
      <section>
        <h2>What is deleted</h2>
        <ul>
          <li>Your name, e-mail address and password</li>
          <li>Your sign-ins on all devices and any codes we sent you</li>
          <li>Your surveyor listing, if you have one, with its phone number, address and working days</li>
        </ul>
        <p>This cannot be undone.</p>
      </section>
      <section>
        <h2>Only delete your listing</h2>
        <p>To keep your account but no longer appear in search, open <Link to="/listing">My listing</Link> and choose “Delete listing”, or switch off “Currently active”.</p>
      </section>
      <Contact />
    </TextPage>
  )
}
