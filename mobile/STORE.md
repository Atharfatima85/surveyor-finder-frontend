# Google Play and App Store

Texts to paste and answers to give. **TODO (owner)** marks what needs a person or a decision.

## Before the first upload

- **TODO (owner)**: confirm the app id `com.nearestsurveyor.app` (`ios.bundleIdentifier` and `android.package` in `app.json`).
  It cannot be changed after the first upload.
- **TODO (owner)**: the backend and website must run at https://nearestsurveyor.com, including `/privacy` and `/delete-account`.
- **TODO (owner)**: a support email address. Both stores show one, and the website shows it on its privacy page.
- **TODO (owner)**: check that the name is free in both stores and does not infringe a trade mark.
- **TODO (owner)**: decide which developer accounts to use. A new personal Google Play account must first run a closed test
  with at least 12 testers for 14 days. An organisation account does not.

## Listing texts

- **Name** (30 characters at most, both stores): Nearest Surveyor
- **Subtitle** (App Store, 30 at most): Surveyors near a UK address
- **Short description** (Google Play, 80 at most): Find surveyors near a UK address by driving distance, and call them.
- **Keywords** (App Store, 100 at most): surveyor,survey,property,building,house,home,postcode,nearby,UK,distance,call
- **Description** (both stores):

  > Nearest Surveyor shows surveyors near a UK address, with the closest by road first.
  >
  > Find a surveyor
  > - Search with a postcode, half a postcode or an address
  > - See the driving distance and driving time for each surveyor
  > - Filter by day and by time of day
  > - See the areas each surveyor covers
  > - Call with one tap
  >
  > For surveyors
  > - Create your own listing with your phone number, areas, working days and shifts
  > - Switch it off when you are not available
  > - Change or delete it at any time
  > - New listings are checked before they appear in search
  >
  > You need a free account, confirmed with a code sent to your email address. You can delete your account in the app.
  >
  > Driving distances and times are estimates. If they are not available, the app shows straight-line distances and says so.

- **Category**: Google Play: House & Home. App Store: Business.
- **Website**: https://nearestsurveyor.com
- **Privacy policy**: https://nearestsurveyor.com/privacy
- **Support address**: **TODO (owner)**

## Pictures

- App icon: `assets/icon.png` (1024 x 1024). Google Play wants a 512 x 512 copy.
- **TODO (owner)**: Google Play feature graphic, 1024 x 500.
- **TODO (owner)**: screenshots from a real phone, for iPhone in the sizes App Store Connect asks for. Use made-up
  surveyors: names and phone numbers of real people must not appear in store pictures.
- iPad pictures are not needed: the app is made for iPhone (`supportsTablet` is off).

## Reviewer account

The app needs a sign-in, so both stores need a working account.

**TODO (owner)**: on the live server create an account, confirm its email address and add an approved sample listing. Enter
the email and password under *App access* (Google Play) and *App Review Information* (App Store), never in this file.

Note for the reviewers:

> Sign in with the account above. On the Search tab enter a UK postcode, for example E1 6BG, and tap Find surveyors. The
> account's own listing is on the My listing tab. Accounts are deleted under Account, Delete account. New listings are checked
> by an administrator before they appear in search.

**TODO (owner)**: make sure the live search has results for the postcode in this note.

## Google Play: data safety

- Is data collected? Yes. Encrypted in transit? Yes (HTTPS). Can people ask for deletion? Yes.
- Delete account address: https://nearestsurveyor.com/delete-account (in the app: Account, Delete account)

| Data | Collected | Required | Purpose |
| --- | --- | --- | --- |
| Name | Yes | Yes | Account, app functionality |
| Email address | Yes | Yes | Account, app functionality |
| User IDs | Yes | Yes | Account, app functionality |
| Phone number | Yes | No, only for a listing | App functionality |
| Address | Yes | No, only for a listing | App functionality |
| In-app search history | Yes | Yes | App functionality |

Facts behind the answers:

- The server keeps no search history for a person. It keeps recently searched places in memory, without the person.
  They are declared because they stay there longer than one request.
- Search text goes from the server to postcodes.io (postcodes) or Nominatim (addresses). Positions go to the OSRM routing
  service. Name, email and account are not sent.
- A listing's name, phone number, half postcode, areas, days and shifts are shown to signed-in people once it is approved.
  Street address and full postcode are shown only to the owner of the listing and to administrators.
- "Shared" is answered No: the companies above, the host and the mail service work for the app, and a listing is published
  because its owner asks for it. **TODO (owner)**: have this and the privacy page checked by an adviser.
- Not collected: device location, contacts, photos, files, payments, health, messages, advertising ids, analytics, crash logs.

## App Store: app privacy

All data is used for app functionality only. Nothing is used for tracking.

| Type | Linked to the person |
| --- | --- |
| Name, email address, phone number, physical address | Yes |
| User ID | Yes |
| Search history | No |

## Other questions

- **Ads**: none. **Purchases**: none. **News, health, finance, government app**: no.
- **Audience**: 18 and over. Not made for children.
- **Age rating**: no violence, sexual content, gambling or chat. People publish contact details in a listing, and an
  administrator checks each new listing and each change of name, phone, address or postcode. Changes to areas, days and
  shifts are not checked again.
- **Export compliance**: only standard HTTPS encryption, already answered in `app.json`.
- **Permissions**: internet access. No location, camera, contacts, storage or notifications.

## Risks to settle before review

- Apple may treat listings as content made by users and ask for a way to report one (guideline 1.2). The app and the server
  have no "Report this listing". **TODO (owner)**: add it, or be ready to explain the approval step.
- Listings added by an administrator show the name and phone number of people who may not have an account.
  **TODO (owner)**: make sure each of them has agreed.
- The routing and address services are public servers with limits for free use. **TODO (owner)**: choose a paid or own
  service before the app has many users.

## Upload

1. `npx eas-cli build --profile production --platform all`
2. Google Play: create the app and upload the first `.aab` by hand to *Internal testing*. Later versions can use
   `npx eas-cli submit --platform android`.
3. App Store: `npx eas-cli submit --platform ios`, test with TestFlight, then submit for review.
