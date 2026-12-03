# Learn Cyber Security

Practise everyday security decisions with twenty scenario cards covering sign-in, phishing, backups and reporting. Choose all-day explanations or a scheduled reveal.

![Full screen](screen.png)

## Install

Import [the ZIP](../../dist/learn-cyber.zip) into a private plugin. See the [publishing guide](../../PUBLISHING.md) for review and sync.

- Start at card offset — default `0`
- Answer display — default `fact`
- Reveal hour (local, 0–23) — default `16`

## Listing and data

Use the opening paragraph as the listing description. Refresh every 60 minutes. Source and attribution: [CISA · Secure Our World](https://www.cisa.gov/secure-our-world). The recipe runs inside TRMNL Serverless. Time labels use the device owner’s IANA time zone when supplied, otherwise UTC. Source-specific time scales are labelled on screen.

## Deck

The first successful refresh anchors day one in saved state. Cards advance at local midnight. The offset changes the starting card.

- **Why give each account a different password?** A leak at one service can expose a reused password elsewhere. Unique generated passwords keep that damage confined to one login.
- **What makes a password manager useful?** It can generate and store long unique passwords. Protect the vault with a strong master password and enable a second factor where offered.
- **Why are two passwords still one kind of factor?** Both prove knowledge. A separate possession factor, such as a registered security key, asks for a different kind of proof.
- **What stays on your side when you sign in with a passkey?** The private credential signs a challenge. The service verifies the signature with a public key associated with your account.
- **Where should you keep one-time recovery codes?** Keep them somewhere protected that you can reach if your usual sign-in device is lost. Treat each unused code like a spare key.
- **An approval request appears during lunch. What now?** Deny a sign-in you did not initiate. Review account activity through the official app and report the unexpected request.
- **A message says your parcel fee is overdue. How do you check?** Open the carrier’s app or type its known address yourself. Check your shipment there before sharing payment details.
- **A colleague urgently requests a bank-detail change. What helps?** Confirm through a previously known phone number or separate trusted channel. Contact details in the request may belong to someone else.
- **Why update a device that already works?** Updates can repair security flaws as well as add features. Enable automatic updates where practical and restart when required.
- **What changes when a device stops receiving security updates?** Newly discovered weaknesses may remain exposed. Plan a supported replacement or restrict what the device can access.
- **Why use an ordinary account for routine work?** It limits the changes a mistake or unwanted program can make. Elevate privileges only for a specific administrative task.
- **A project has ended. Which document setting deserves a look?** Review who can open its files. Remove obsolete collaborators and public links that the project no longer needs.
- **How do you know a backup is usable?** Restore a sample into a separate location and open it. A successful backup notification alone cannot demonstrate a successful recovery.
- **Why keep a backup separate from the working device?** A fault, theft or unwanted change can affect the original and connected copies together. An isolated copy gives recovery another route.
- **What does disk encryption protect on a lost laptop?** It protects stored data when the decryption key is unavailable. Lock the device and protect the account that unlocks it.
- **What does HTTPS tell you about a website?** The browser has an encrypted connection to the named site. A deceptive site can also have a valid certificate.
- **A torch app asks for your address book. What should you consider?** Match each permission to a feature you intend to use. Deny unnecessary access and review older grants in device settings.
- **You signed in on a borrowed computer. What next?** Sign out. From your own device, review active sessions and revoke the borrowed computer’s session if it remains listed.
- **You entered a work password on a suspicious page. Who needs to know?** Use the organisation’s known reporting channel promptly. Follow its recovery steps so responders can protect the account and related sessions.
- **Why keep timestamps with security events?** They help responders reconstruct the order of events across devices. Consistent time zones and synchronised clocks make that comparison easier.
