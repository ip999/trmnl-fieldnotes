const SOURCES = [["NIST", "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#mfc"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#mfca"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#savedrecovery"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#out-of-band"], ["FTC", "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"], ["FBI", "https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise"], ["CIS 2.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 5.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["Google Drive Help", "https://support.google.com/drive/answer/2494822?hl=en"], ["CIS 11.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 11.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-111", "https://csrc.nist.gov/pubs/sp/800/111/final"], ["FTC", "https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know"], ["Android Help", "https://support.google.com/android/answer/9431959?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/6294825?hl=en"], ["CIS 17.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 8.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#password"], ["FTC", "https://consumer.ftc.gov/articles/how-secure-your-home-wi-fi-network"], ["FTC", "https://consumer.ftc.gov/articles/how-remove-your-personal-information-you-get-rid-your-phone"], ["NIST SP 800-88", "https://csrc.nist.gov/pubs/sp/800/88/r2/final"], ["NIST SP 800-34", "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf"], ["CIS 8.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.6", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/how-websites-and-apps-collect-and-use-your-information"], ["NIST SP 800-30", "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf"], ["OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#passwordver"], ["CIS 4.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 10.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/how-secure-your-voice-assistant-protect-your-privacy"], ["FTC", "https://consumer.ftc.gov/articles/how-avoid-scam"], ["Android Help", "https://support.google.com/android/answer/9079129?hl=en"], ["CIS 4.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 10.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/securing-your-internet-connected-devices-home"], ["NIST CSF 2.0", "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"], ["Android Help", "https://support.google.com/android/answer/6160491?hl=en"], ["CIS 1.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 4.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CISA", "https://www.cisa.gov/stopransomware/ransomware-guide"], ["CIS 9.6", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/how-secure-your-home-security-cameras"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#throttle"], ["FTC", "https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information"], ["CIS 1.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 4.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 9.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"], ["FTC", "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams"], ["CIS 2.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 4.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 12.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.9", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#biometric_use"], ["CIS 2.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 6.1–6.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 13.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#sfotpa"], ["FTC", "https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account"], ["CIS 2.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 5.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-207", "https://csrc.nist.gov/pubs/sp/800/207/final"], ["FTC", "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business"], ["CISA", "https://www.cisa.gov/sbom"], ["CIS 3.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 5.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 8.9", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 12.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams"], ["CISA", "https://www.cisa.gov/sites/default/files/2023-12/SbD-Alert-How-Software-Manufacturers-Can-Protect-Customers-by-Eliminating-Default-Passwords-508c_0.pdf#page=2"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#verifier-name-binding"], ["Mozilla Support", "https://support.mozilla.org/en-US/kb/common-myths-about-private-browsing"], ["CIS 6.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"], ["CIS 12.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SSDF", "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#bindexisting"], ["CIS 14.6", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/what-do-if-you-were-scammed"], ["FTC", "https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#loss-theft-damage-and-compromise"], ["Mozilla Support", "https://support.mozilla.org/en-US/kb/tips-assessing-safety-extension"], ["CIS 5.6", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 14.9", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#syncable-authenticators"], ["MDN", "https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security"], ["CISA", "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"], ["CIS 8.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/online-shopping"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#export"], ["CIS 7.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 8.12", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 16.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#s-5-2-10"], ["CIS 3.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#sessionreauthn"], ["CIS 3.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 11.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"]];
const DECK = [
["Unique passwords", "Why give each account a different password?", "A leak at one service can expose a reused password elsewhere. Unique generated passwords keep that damage confined to one login.", 0],
["Password managers", "What makes a password manager useful?", "It generates and stores unique passwords. Give the vault a strong master password and use multi-factor authentication where offered.", 0],
["Multiple factors", "Why are two passwords still one kind of factor?", "Both prove knowledge. A registered security key adds proof of possession, a different kind of evidence.", 1],
["Passkeys", "What stays on your side when you sign in with a passkey?", "The private credential signs a challenge. The service verifies the signature with a public key associated with your account.", 2],
["Recovery", "Where should you keep one-time recovery codes?", "Keep them somewhere protected that you can reach if your usual sign-in device is lost. Treat each unused code like a spare key.", 3],
["Unexpected prompts", "An approval request appears during lunch. What now?", "Deny a sign-in you did not start. Check recent activity in the official app and report the unexpected request.", 4],
["Phishing", "A message says your parcel fee is overdue. How do you check?", "Open the carrier’s app or type its known address yourself. Check your shipment there before sharing payment details.", 5],
["Verification", "A colleague urgently requests a bank-detail change. What helps?", "Confirm through a previously known phone number or separate trusted channel. Contact details in the request may belong to someone else.", 6],
["Updates", "Why update a device that already works?", "Updates can repair security flaws as well as add features. Enable automatic updates where practical and restart when required.", 0],
["Support life", "What changes when a device stops receiving security updates?", "Newly discovered weaknesses may remain exposed. Plan a supported replacement or restrict what the device can access.", 7],
["Least privilege", "Why use an ordinary account for routine work?", "It limits the changes a mistake or unwanted program can make. Elevate privileges only for a specific administrative task.", 8],
["Sharing", "A project has ended. Which document setting deserves a look?", "Review who can open its files. Remove obsolete collaborators and public links that the project no longer needs.", 9],
["Backups", "How do you know a backup is usable?", "Restore a sample into a separate location and open it. A successful backup notification alone cannot demonstrate a successful recovery.", 10],
["Separate copies", "Why keep a backup separate from the working device?", "A fault, theft or unwanted change can affect the original and connected copies together. An isolated copy gives recovery another route.", 11],
["Device encryption", "What does disk encryption protect on a lost laptop?", "It protects stored data when the decryption key is unavailable. Lock the device and protect the account that unlocks it.", 12],
["Browser signals", "What does HTTPS tell you about a website?", "The connection to the named site is encrypted. Check the domain too. A deceptive website can also use HTTPS.", 13],
["Permissions", "A torch app asks for your address book. What should you consider?", "Match each permission to a feature you intend to use. Deny unnecessary access and review older grants in device settings.", 14],
["Session controls", "You signed in on a borrowed computer. What next?", "Sign out. From your own device, review active sessions and revoke the borrowed computer’s session if it remains listed.", 15],
["Incident reporting", "You entered a work password on a suspicious page. Who needs to know?", "Use the organisation’s known reporting channel promptly. Follow its recovery steps so responders can protect the account and related sessions.", 16],
["Logs", "Why keep timestamps with security events?", "They help responders reconstruct the order of events across devices. Consistent time zones and synchronised clocks make that comparison easier.", 17],
["Passphrases", "Why can several randomly chosen words make a strong password?", "Several independently chosen random words can make a long, hard-to-guess password. A familiar quotation is more predictable.", 18],
["Attachments", "An unexpected invoice arrives from a familiar sender. What next?", "Check with the sender through a known channel before opening the file. A familiar account can send a fraudulent message.", 5],
["Remote management", "When is it sensible to switch off remote router management?", "When nobody needs to administer the router from the internet. Manage it locally to reduce unnecessary exposure.", 19],
["Phone handover", "What should come before a factory reset on a phone you will sell?", "Back up data you intend to keep and check you can access the copy. Then follow the manufacturer’s erasure instructions.", 20],
["Link audiences", "Who can open a document shared with anyone holding its link?", "Anyone who obtains the link, subject to the service’s settings. Use named recipients for a controlled audience.", 9],
["Media sanitisation", "What determines how a retired storage device should be sanitised?", "Consider the type of media, data sensitivity and its next destination. Use a method appropriate to that combination.", 21],
["Recovery time", "A service can be unavailable for four hours. What does that guide?", "Its recovery time objective. Plan and test how quickly the service can return to an acceptable level.", 22],
["Time sources", "Two devices disagree about when a file was changed. What can help?", "Compare their clock settings and time sources before reconstructing the sequence. Clock skew can reverse apparent event order.", 23],
["Vendor changes", "Why revisit a supplier after the initial security review?", "Its service, ownership or security practices can change. Review changes that affect data handling or operational dependence.", 24],
["Activity history", "Why can two shopping sites seem to know what you viewed elsewhere?", "Shared advertising or analytics services can track activity across sites and use it to personalise advertising.", 25],
["Residual risk", "What remains after a team deploys a safeguard?", "Some risk can remain. Assess the remaining exposure and decide who is responsible for accepting or reducing it.", 26],
["Credential rotation", "How can you replace an unexposed service key without interrupting work?", "Install the replacement, check dependent jobs, then retire the old key. A leaked key calls for prompt containment.", 27],
["Password changes", "When should you change a strong, unique password?", "Change it when it may have been exposed. Routine calendar changes alone can encourage predictable variations.", 28],
["Account warnings", "A message says your subscription expires tonight. Where do you look?", "Open the service using your saved bookmark or app. Check the account there before acting on the message.", 5],
["Router updates", "Your phone updates automatically. What about your router?", "Check the router or provider’s update settings. Router firmware needs security fixes too.", 19],
["Removable storage", "Which items can a phone reset leave in your hand?", "Check for a SIM and removable memory card. Remove them before giving the device to someone else.", 20],
["Folder inheritance", "Why check the parent folder before storing a private document?", "A folder’s sharing settings can grant access to files inside it. A restricted folder suits a smaller audience.", 9],
["Automatic locks", "Why lock an unattended office workstation even inside the building?", "An open session carries its user’s permissions. A screen lock requires the next person to authenticate.", 29],
["Recovery point", "A business can recreate one hour of lost orders. What does that guide?", "Its recovery point objective. Make recoverable copies often enough to keep potential data loss within that window.", 22],
["Removable media", "Why disable automatic execution when a USB drive is inserted?", "A device should not start programs simply because it was connected. Review the medium through an approved process.", 30],
["Incident roles", "Why name an incident coordinator before anything goes wrong?", "Someone must organise decisions, assign work and keep responders informed. Agree on a backup person too.", 31],
["Accidental recording", "Why check a smart speaker’s activity history after an odd response?", "The speaker may have mistaken background speech for its wake word. Its history lets you review what it captured.", 32],
["Reassessment", "Why revisit a risk assessment after moving a service online?", "Its users, dependencies and exposure may have changed. Earlier assumptions can stop describing the new environment.", 26],
["Short-lived credentials", "Why give a temporary job a credential that expires?", "A credential with a short lifetime limits how long it can be reused after the intended work ends.", 27],
["Common passwords", "Why might a service reject a long password at signup?", "It may match a list of common or compromised choices. Pick a fresh password rather than making a small variation.", 28],
["Urgency", "Why would a caller insist that you stay on the line?", "Pressure leaves less time to verify the story. End the call and contact the organisation through a number you already trust.", 33],
["Router firewall", "What does enabling the router’s firewall do?", "It filters network traffic according to rules. Check that it is enabled after setup or a reset.", 19],
["Screen locks", "Why choose a screen lock that requires a credential?", "A swipe alone allows whoever holds the phone to open it. Use a PIN, pattern or password suited to the device.", 34],
["File ownership", "A team member is leaving. Who owns their shared project files?", "Check the owner and transfer control where needed. Shared access alone may leave continuity tied to a departing account.", 9],
["Device baseline", "Why keep an approved setup for a newly issued laptop?", "A baseline applies expected safeguards consistently and gives support staff a reference when settings change.", 35],
["Dependencies", "Why can restoring a sales database alone leave sales offline?", "The application may also need identity, networking or other services. List these dependencies in the recovery plan.", 22],
["Malware detection", "Why keep anti-malware protection current after installation?", "Its detection engine and threat information change over time. Enable supported updates and check that protection remains active.", 36],
["Incident contacts", "During an outage, the team contact list is in the offline system. What helps?", "Keep an accessible, protected copy of essential contacts and confirm it periodically.", 37],
["Device features", "What should you do with a connected device feature you never use?", "Turn it off where possible. Each enabled connection or remote feature creates another setting to secure.", 38],
["Security profiles", "How can a small team choose what to improve first?", "Compare its current security outcomes with its target outcomes. Prioritise the gaps that matter most to its mission.", 39],
["Source repositories", "Where should a program obtain its production password?", "Use an approved secret store or secure delivery mechanism. A password committed to source code can spread to copies and history.", 27],
["Password storage", "Why store passwords with a slow, salted hash?", "A unique salt separates users’ hashes. A deliberately costly hash makes each guess more expensive if the password database leaks.", 28],
["Gift cards", "A supposed official demands payment by gift card. What gives it away?", "Gift-card numbers can transfer spending power immediately. Treat a demand to pay an official this way as a scam.", 33],
["Connected appliances", "Why check security support before buying a smart appliance?", "A long-lived appliance may depend on software. Find out whether updates are available and how they are delivered.", 38],
["Device location", "When should you check your lost-device service?", "While you still have the device. Confirm the service is enabled and that you can reach it from another device.", 40],
["Asset owners", "A laptop appears on the inventory. What useful detail is missing?", "Record who is responsible for it. An owner can confirm its purpose, approve changes and arrange repairs or retirement.", 41],
["Unused services", "A file server runs an old service nobody needs. Why retire it?", "Each running service needs maintenance and exposes another interface. Removing it reduces that burden.", 42],
["Backup protection", "An archive contains years of payroll records. Who should read it?", "Restrict backup access according to the sensitivity of the original records. Encrypt sensitive copies and control who can restore them.", 43],
["Email filtering", "Why might a mail gateway block a file type rarely used at work?", "Filtering unnecessary attachment types reduces exposure. Provide an approved way to transfer files the business genuinely needs.", 44],
["Tabletop exercises", "How can a team rehearse an incident without interrupting live systems?", "Work through a fictional scenario together. Ask who decides, who communicates and which records or resources each step needs.", 45],
["Camera access", "A former housemate could watch your door camera. What needs checking?", "Review both the camera account and shared viewer permissions. Remove access that should have ended.", 46],
["Governance", "Who decides which security risks an organisation can accept?", "Leadership sets direction and assigns accountability. The decision depends on business impact as well as technical detail.", 39],
["Exposed keys", "A real API key appeared in a public project. Is deleting the text enough?", "Revoke or rotate the key. Copies may already exist, so treat the original credential as exposed.", 27],
["Login limits", "Why does a service slow down repeated sign-in attempts?", "Limiting attempts reduces the number of guesses someone can try against an account over a given period.", 47],
["QR codes", "What should you inspect before opening a scanned QR code?", "Read the destination in the scanner preview. If a payment code looks altered, find the official payment site independently.", 48],
["Default settings", "Why change a connected device’s factory login?", "Shared or predictable factory credentials can leave control open to others. Set a unique credential during setup.", 38],
["Remote erasure", "What trade-off comes with erasing a missing Android phone?", "Erasure removes data from the phone. You generally lose the ability to locate it through Find Hub afterward.", 40],
["Unknown devices", "An unfamiliar device appears on the office network. What comes first?", "Establish whether it belongs there. Use the organisation’s process to remove or isolate unauthorised equipment.", 49],
["Local firewall", "Why keep a laptop firewall active away from the office?", "The laptop may join networks outside company control. Its own firewall can continue filtering incoming connections there.", 50],
["Immutable copies", "How can a write-protected backup help after ransomware?", "A protected version resists alteration or deletion during its retention period. It can preserve an earlier recovery point.", 43],
["DNS filtering", "What can a protective DNS service do for a mistyped or harmful link?", "It can block resolution of domains on its threat lists. Newly created or unlisted domains may still resolve.", 51],
["Incident follow-up", "After service is restored, what can the team still learn?", "Review what happened, where response slowed and which changes would reduce recurrence. Assign owners to follow-up work.", 52],
["PIN choices", "How much does adding two random digits change a PIN?", "A six-digit PIN has 100 times as many possible values as a four-digit PIN. Predictable sequences waste that advantage.", 34],
["Recovery feedback", "Why ask frontline staff what happened after service returned?", "They can identify functions still missing or degraded. Use feedback to verify recovery and improve the next response.", 39],
["Idle timeouts", "What risk does an idle session timeout reduce?", "An idle timeout limits how long an abandoned session stays usable. It helps when someone walks away without signing out.", 53],
["Security questions", "Why is a childhood street a weak recovery secret?", "Personal history may be public. Prefer a stored recovery code or a second registered authenticator where the service supports one.", 28],
["Fake support", "A browser alert gives a phone number to remove a virus. Call it?", "Close the alert. If you need support, find the vendor yourself through its official support site.", 54],
["Retired devices", "What network risk can a forgotten smart plug create?", "A connected device can remain reachable long after you stop updating it. Disconnect devices you no longer use.", 38],
["Tracking pixels", "How can a tiny image reveal that a page was viewed?", "Loading it sends a request to its host. The host can associate that request with a visit or other activity.", 25],
["Software inventory", "A vendor announces a security fix. Which list will save time?", "A software inventory identifies installed products and versions. It helps find the devices that need the fix.", 55],
["Guest accounts", "What should happen to a factory-installed guest account you never use?", "Disable it where supported. Unused accounts create additional routes into a device.", 56],
["Alternate work", "A critical service goes offline during a shift. Why plan a manual fallback?", "A rehearsed alternative can keep essential work moving until systems return. Include how to reconcile the records afterward.", 22],
["Network maps", "A small office loses internet after moving equipment. What document helps?", "A current network diagram shows important devices, links and dependencies. Update it when the layout changes.", 57],
["Reporting thresholds", "Why define what counts as a security incident in advance?", "Clear criteria help staff escalate events consistently. Include a route to ask for help when the situation is uncertain.", 58],
["Lost phone message", "What can a lost-device lock screen do for an honest finder?", "Where supported, display return contact details while keeping the device locked. Choose a contact you can reach without the lost phone.", 40],
["Incident detection", "How is detecting a problem different from responding to it?", "Detection identifies and analyses signs of an incident. Response coordinates decisions and action once an incident is identified.", 39],
["Absolute timeouts", "Why might an app require another login during a long active session?", "A service can expire a session after a fixed period even while it is active. This limits how long one login can grant access.", 53],
["Biometrics", "How does a fingerprint help unlock a security key?", "The key checks the fingerprint locally before allowing use. The website can verify a signature without receiving the fingerprint.", 59],
["Remote support", "A stranger offers to fix a slow computer remotely. What is at stake?", "Remote access can expose files and account sessions. Seek help through a trusted support provider you contact yourself.", 54],
["Camera placement", "What should you consider before installing a camera indoors?", "Think through what a remote viewer could see or hear. Choose the location and viewing permissions accordingly.", 46],
["Device fingerprints", "How can sites recognise a browser without saving a cookie?", "A combination of browser and device characteristics can distinguish it from others. This is called fingerprinting.", 25],
["Unapproved software", "Why ask before installing a handy free tool on a work laptop?", "It may handle company data or require updates nobody owns. Use the approval process so the organisation can support it.", 60],
["Access lifecycle", "A colleague moves from finance to design. What access changes?", "Grant the permissions required by the new role and remove old finance permissions that are no longer justified.", 61],
["Recovery drills", "Why time a recovery rehearsal as well as checking that it works?", "A successful restore may still be too slow for the business. Compare measured recovery time with the agreed objective.", 22],
["Network segmentation", "Why separate a till network from a visitor network?", "Separate segments can limit which systems communicate. Apply rules between them to protect payment operations.", 62],
["Familiar voices", "An urgent caller sounds exactly like a relative. How can you check?", "Call the relative on their usual number. If you cannot reach them, verify the story with someone else who knows them.", 63],
["Link expiry", "A client needs a file for one review period. How do you limit later access?", "Where supported, set an access expiry. Otherwise schedule a review and remove the client’s permission when the work ends.", 9],
["Stakeholders", "A booking system goes offline. Who besides IT needs to know?", "Identify affected staff, customers and suppliers. Use the response plan to share information each group needs.", 39],
["Logout", "What should a service do when you explicitly sign out?", "Invalidate the session on the server and clear the browser’s session token. A leftover copy should no longer grant access.", 53],
["Authenticator apps", "Why do two codes from the same app differ a minute apart?", "A time-based authenticator combines a shared secret with the time. The service accepts codes within a short time window.", 64],
["Forwarding rules", "Your email account was recovered. Why inspect forwarding rules?", "An unwanted rule could still copy new messages elsewhere. Remove unfamiliar forwarding addresses and filters.", 65],
["Camera logs", "A camera records who viewed its feed. What can you learn?", "Unexpected view times or devices may reveal unauthorised access. Check against the people you allowed to use it.", 38],
["Ad settings", "What can change when you turn off personalised ads?", "The ads you see may depend less on your activity. You can still receive ads and other forms of tracking may continue.", 25],
["Approved applications", "How can a shared kiosk limit the software it runs?", "Allow only the applications it needs. An approved list makes unexpected programs harder to run.", 66],
["Dormant accounts", "Why examine an account with no recent sign-ins?", "It may belong to someone who left. Confirm whether it is needed and disable it when access is no longer authorised.", 67],
["Recovery plans", "A team moved its database to a new provider. What plan needs revisiting?", "Update the recovery plan and exercise its new steps. Old access details, dependencies or restore procedures may no longer work.", 22],
["Zero trust", "Does joining the office network alone prove a device should see payroll?", "No. Access decisions should consider the user, device and requested resource, even when the connection starts inside the office.", 68],
["Caller ID", "Your bank’s name appears on an incoming call. Does that identify the caller?", "Caller ID can be spoofed. For a sensitive request, end the call and use the number on your bank card or its official app.", 33],
["Copier storage", "Why consider an office copier when returning leased equipment?", "Some digital copiers store documents internally. Check the device’s storage and agree on secure removal before handover.", 69],
["Software ingredients", "What can a software bill of materials tell a buyer?", "It lists components in a product and helps locate affected dependencies when a supplier issues a security advisory.", 70],
["Cookie protection", "What does the Secure setting on a browser cookie mean?", "Send the cookie over secure connections. This helps keep session credentials out of ordinary unencrypted HTTP requests.", 53],
["Code secrecy", "A caller asks for the code you just received. What do you do?", "Keep it private. A real-time code can authorise a sign-in while the caller is still on the line.", 4],
["Recovery contacts", "Why inspect recovery addresses after an account takeover?", "Someone may have added their own contact details. Remove unfamiliar entries and verify that you control the remaining ones.", 65],
["Camera encryption", "What should protect a video feed you view away from home?", "Choose a camera and service that encrypt the video connection. Also secure the account allowed to watch it.", 46],
["Cookies", "Why might clearing site cookies sign you out?", "A cookie can carry an identifier for your signed-in session. Removing it makes the browser lose that identifier.", 25],
["Data inventory", "Where would you look first to find all copies of customer records?", "Start with a data inventory covering devices, cloud services and backups. Include who owns each collection.", 71],
["Service accounts", "A scheduled report runs under its own identity. Who owns that account?", "Assign an owner and document its purpose. Review its permissions and whether the job still needs it.", 72],
["External logs", "Why collect key log events away from the device that creates them?", "A separate copy can survive local failure or tampering. Protect the destination and control access to it.", 73],
["Network administration", "Why use encrypted management connections for network equipment?", "Configuration changes and credentials cross that connection. Encryption protects them in transit.", 74],
["Prize fees", "You won a competition but must pay to receive the prize. What is the catch?", "A demand for payment to release a prize is a scam. Keep your money and personal details.", 75],
["Paper collection", "A visitor can reach the tray where payroll prints. What should change?", "Control access to sensitive printouts. Collect them promptly or use a printing arrangement that limits who can retrieve them.", 69],
["Secure defaults", "Why should a product’s initial settings restrict access?", "Many users keep the defaults. Starting with limited access reduces exposure before the owner has configured the product.", 76],
["Browser scripts", "Why might a website mark a session cookie HttpOnly?", "It prevents ordinary page scripts from reading the cookie directly, reducing one route by which its value could be exposed.", 53],
["Phishing resistance", "Why does a passkey fail on a lookalike website?", "Its credential is bound to the relying party’s domain. A lookalike domain cannot request that site’s credential.", 77],
["Contact warnings", "Friends got a money request from your hacked account. What helps?", "Warn them through a separate channel. Tell them to disregard the request so trust in your name does less damage.", 65],
["Voice recordings", "What might remain after a smart speaker answers a question?", "The linked account may retain a recording or transcript. Check its history and deletion settings.", 32],
["Private browsing", "Who can still see activity from a private browser window?", "Sites you visit and network operators may still observe activity. Private mode mainly limits what the browser retains locally.", 78],
["Data minimisation", "A booking form asks for a birth date nobody uses. What should change?", "Remove the field. Information you never collect cannot be exposed from your booking records.", 69],
["Role-based access", "How can a growing team grant consistent permissions to new cashiers?", "Define a cashier role with the required permissions. Assign the role instead of building a different access list for each person.", 79],
["Sensitive logs", "What should an application avoid writing into its logs?", "Keep passwords, access tokens and other secrets out. A diagnostic record can become a second place those secrets are exposed.", 80],
["Remote work", "A work laptop needs to reach internal tools from home. Which route fits?", "Use the organisation’s approved remote-access service and sign-in controls. It can apply the same access rules to remote users.", 81],
["Search adverts", "Why can searching for a support phone number lead you astray?", "An advert may impersonate the company. Start from the product’s official website or documentation.", 54],
["Sensitive requests", "Someone asks a colleague for a customer record over the phone. What matters?", "Verify both the requester’s identity and their authority to receive the information before releasing it.", 69],
["Release integrity", "Why does a publisher provide a way to verify a software release?", "Users need to check that the files they received match the intended release. Verify through a trusted publisher channel.", 82],
["Routine activity", "Why log security-relevant successes as well as failures?", "A successful login or privilege change can matter during an investigation. A failure-only record may omit the important event.", 80],
["Backup authenticators", "How can you prepare for losing your only security key?", "If the service supports multiple keys, register a spare before you need it. Store it separately from the key you carry.", 83],
["Email recovery", "Why prioritise securing your email after several accounts are exposed?", "Other services may send password resets there. Control of the mailbox can open recovery routes into those accounts.", 65],
["Speaker accounts", "Why review which services a smart speaker can reach?", "Linked services may expose calendars, messages or purchases to voice commands. Keep only the connections you intend.", 32],
["Private downloads", "What survives when you close a private browsing window?", "A downloaded file you saved can remain on the device. Closing the window does not erase that file.", 78],
["Retention", "Why give an old customer export a deletion date?", "Keeping unnecessary copies adds exposure. Set a retention period that matches the purpose and applicable requirements.", 69],
["Access reviews", "Why ask a manager to review a list of people with payroll access?", "They can spot people whose duties changed. A working login alone is no evidence that access is still appropriate.", 79],
["Event context", "A log line says “access denied”. What context would help support staff?", "Record the time, action, relevant identity and outcome. Include enough context to explain the event without recording secrets.", 80],
["Lost equipment", "A work tablet is missing, but it was locked. Should it still be reported?", "Yes. Report it promptly so the team can assess its data, revoke access or use available device-management features.", 84],
["Payment recovery", "You have just sent money to a scammer. Who should you contact first?", "Tell the bank or payment service immediately. Ask whether it can stop or reverse the payment and protect the account.", 85],
["Evidence handling", "A responder finds useful evidence on a compromised computer. Why preserve it?", "The original records can help establish what happened. Coordinate preservation before cleanup changes or destroys them.", 86],
["Issue intake", "Why publish a security contact for a product?", "It gives people a reliable route to report a concern privately and helps the team route it to someone who can act.", 82],
["Overlogging", "Why can collecting every available detail make monitoring worse?", "Excessive noise can obscure useful events and expose sensitive data. Choose records that support a clear purpose.", 80],
["Lost authenticators", "Your registered security key is missing. What should happen to its registration?", "Use a backup sign-in or the provider’s recovery process to revoke the missing key. Register a replacement from a trusted session.", 87],
["Unsent messages", "Your contacts mention messages you never sent. What might it mean?", "Someone may be using your account or impersonating you. Review account activity through the official service.", 65],
["Microphone controls", "How can you stop a smart speaker listening during a private call?", "Use its physical microphone control where available. Check the device’s indicator to confirm its listening state.", 32],
["Browser extensions", "Why read an extension’s requested permissions before installing it?", "Some permissions allow access to data on many sites. Check whether that access fits the feature you want.", 88],
["Paper records", "What should happen to a printed list of customer details after use?", "Store it securely while required. Follow the organisation’s secure disposal process once the need ends.", 69],
["Central accounts", "What continuity benefit does one managed identity directory offer?", "Administrators can change access in one place for connected services. Check separately for apps outside the directory.", 89],
["Correlation IDs", "How can support follow one request through several services?", "Give the interaction an identifier and record it in related events. This links the steps even when different systems handle them.", 80],
["New software training", "Why does a payroll clerk need different security practice from a developer?", "Their systems and decisions differ. Train each role on realistic mistakes and on the safeguards it can actually use.", 90],
["Unwanted texts", "An unexpected message asks you to reply for more details. What is safer?", "Use your device’s junk-reporting option or your carrier’s reporting route. Avoid interacting with the sender or its links.", 91],
["Breach scope", "A customer list was exposed. Which detail changes the response?", "Identify exactly which fields and which people were affected. A list of names presents different risks from a list with credentials.", 86],
["Root causes", "A fixed bug has close cousins elsewhere in a product. What should change?", "Investigate the underlying design or process and check related components. One patch may fix only the first example.", 82],
["Clean recovery", "Why inspect a backup before restoring after an incident?", "A recovery copy may contain compromised files or changes. Check the copy and restore into a trusted environment.", 43],
["Synced credentials", "How can a passkey appear on a replacement phone?", "Some credential managers sync encrypted passkeys across devices. Protect the account and recovery methods that control that sync.", 92],
["Sender names", "Why inspect the full sender address on a payment request?", "Display names can be copied. A small change in the actual domain can reveal an impersonator even when the name looks familiar.", 6],
["Location access", "Does a navigation app always need access to your location?", "Permission while you use the app may suffice. Background access allows collection even when you are doing something else.", 14],
["Certificate warnings", "A familiar website shows a certificate warning. What does it mean?", "The browser cannot establish its usual trust in the connection. Avoid entering sensitive data until the cause is resolved.", 93],
["Physical access", "Why lock a storage room containing old office computers?", "Retired devices can still contain data. Restrict access until their storage has been appropriately sanitised.", 69],
["Patch priorities", "Which clue suggests a software fix deserves urgent attention?", "CISA’s KEV catalogue records vulnerabilities known to have been exploited. Match its entries to software you actually operate.", 94],
["Log capacity", "Why monitor free space on a log collector?", "A full destination can stop accepting events. Size it for the planned retention period and watch for collection failures.", 95],
["Outsourced services", "Why record which supplier hosts your appointment system?", "Its outage or security issue affects your work. Maintain a contact, responsible owner and list of services supplied.", 96],
["Checkout records", "What is worth keeping after an online purchase?", "Save the order confirmation, seller details and payment record. They help if the item never arrives or the charge is wrong.", 97],
["Public updates", "What makes a customer incident update useful during an investigation?", "State what is known, what steps people can take and where to find verified updates. Correct details as evidence changes.", 86],
["Development access", "Why limit who can change software release settings?", "Those settings affect the files delivered to users. Use controlled access and review significant changes.", 82],
["Recovery sequence", "Why address the cause of an incident before reconnecting systems?", "Otherwise the same exposure can affect the restored systems. Verify protections and watch for renewed signs of trouble.", 43],
["Device-bound keys", "What trade-off comes with a device-bound passkey?", "Its private key stays on that authenticator. Prepare another sign-in or recovery method in case the device is lost.", 98],
["Router passwords", "Why are there two different passwords on a typical home router?", "One admits devices to Wi-Fi. The administrative password controls the router’s settings. Protect both separately.", 19],
["One-time permissions", "When would a one-time camera permission be useful?", "For a single task such as scanning a receipt. The app will need permission again on a later occasion.", 14],
["Traffic integrity", "What does TLS protect besides the secrecy of a connection?", "It detects in-transit tampering between the two ends of the encrypted connection.", 93],
["Work travel", "Why take fewer sensitive files on a business trip?", "A lost device then exposes fewer records. Carry only the information the work requires.", 69],
["Application updates", "The operating system is current. What else may still need patches?", "Browsers, office tools and other installed applications have their own update cycles. Include them in patch management.", 99],
["Cloud logs", "A document disappeared from a cloud app. Which record might help?", "Its audit log may show deletion, access changes or account activity. Check what the provider records and how long it retains it.", 100],
["Vendor priorities", "Which supplier needs a deeper review: stationery or payroll hosting?", "Usually payroll hosting, because it handles sensitive records and supports a critical process. Classify suppliers by actual access and impact.", 101],
["Seller reviews", "Why read more than the star rating before buying from a new seller?", "Ratings and reviews can be manipulated. Compare independent sources and look for a pattern in recent complaints.", 97],
["Independent channel", "After a breach notice arrives, where should customers verify it?", "Use the organisation’s known website or contact details. Fraudulent messages can imitate a real breach notification.", 86],
["Test environments", "Why keep development and live customer systems separate?", "Experiments and failures in development should not affect production. Separate their data, access and operating environments.", 102],
["Access boundaries", "Does signing in prove someone may open every record?", "Sign-in establishes identity. An access check still has to verify that the person may read the particular record.", 68],
["Local PINs", "Why can a laptop PIN work without being sent to a website?", "An activation PIN can unlock a credential on the device. The credential then proves possession to the service.", 103],
["Guest Wi-Fi", "What is the benefit of giving visitors their own network?", "A properly isolated guest network provides internet access while keeping private devices on a separate network.", 19],
["Approximate location", "Why choose approximate location for a local forecast?", "A broad area can supply useful weather without granting the app your precise position.", 14],
["Encryption boundaries", "Does TLS keep a message secret from the server that receives it?", "The server can read data at its end of a TLS connection. Keeping a message private from the service requires end-to-end encryption.", 93],
["Data labels", "What is the point of marking a document confidential?", "A classification tells people which handling and sharing rules apply. A label only helps if those rules are followed.", 104],
["Recovery copies", "Why protect backup credentials separately from everyday accounts?", "If everyday access is compromised, separate permissions can keep an intruder from deleting every recovery copy.", 43],
["Log access", "Why restrict who can read diagnostic records?", "Logs may contain identities and sensitive operational details. Limit readers to people who need that information.", 80],
["Supplier contracts", "Where should a supplier’s obligation to report incidents be recorded?", "Put reporting expectations and contact arrangements in the contract so both sides know how to respond.", 105],
["Seller details", "What should you check before taking up an unusually cheap online offer?", "Check who is selling, the total cost and the return terms. A familiar product photo alone says little about the seller.", 97],
["Threats", "How is a threat different from a weakness?", "A threat is something that could cause harm. A weakness is a condition it might take advantage of.", 26],
["Secret ownership", "Why track the owner of an API credential?", "Someone must know which service needs it, how to replace it and when to revoke it. Ownership makes those tasks possible.", 27],
["Fresh verification", "Why might an app ask you to sign in again before changing email?", "The change affects who can recover the account. Fresh verification helps protect it if someone has taken over an open session.", 106],
["Wi-Fi encryption", "What should replace an old router’s WEP setting?", "Use WPA3 Personal where supported or WPA2 Personal. Replace equipment that only supports obsolete encryption.", 19],
["Unused apps", "Why review apps you have not opened in months?", "They may retain permissions for data or sensors. Remove unused apps or review and revoke their grants.", 14],
["File roles", "Which role suits someone who should give feedback but not edit text?", "Grant commenter access where supported. They can suggest feedback while the underlying document remains protected from direct edits.", 9],
["Information flows", "A booking app sends data to a mailing service. What should be mapped?", "Record what moves, its destination and its purpose. This reveals which systems depend on the same customer information.", 107],
["Recovery order", "Which systems should a team plan to restore first?", "Start with services needed for critical work and the systems they depend on. Document the order before an outage.", 108],
["Log integrity", "Why restrict who can modify older audit records?", "If records can be edited without detection, investigators cannot trust their sequence. Protect records and monitor access.", 80],
["Supplier offboarding", "The contract ends today. Which security tasks still remain?", "Revoke the supplier’s access and arrange return or deletion of data as agreed. Check connected services as well as accounts.", 109],
["Public Wi-Fi", "What protects the contents of a banking session on shared Wi-Fi?", "An up-to-date app or browser using a valid encrypted connection protects data in transit. Check that you reached the real bank.", 13],
["Likelihood and impact", "Two incidents are equally likely. Why might one matter more?", "Consider the consequences for people and critical operations. Likelihood alone does not describe the risk.", 26],
["Scoped credentials", "A reporting app reads invoices. Should its key be able to edit payroll?", "Grant only the operations and resources the app needs. A narrow credential limits damage if it is exposed.", 27]
];
const LEARNING = true;
const ACTION = false;
// Each generated transform includes this runtime and exactly one recipe.
async function readJSON(url) {
  const response = await fetch(url, {headers: {'User-Agent': 'TRMNL-Fieldnotes/1.0 (https://github.com/ip999)'}, signal: AbortSignal.timeout(10000)});
  if (!response.ok) throw Error('Source unavailable');
  return response.json();
}
function number(value) {
  if (value === null || value === undefined || value === '' || !Number.isFinite(Number(value))) throw Error('Incomplete reading');
  return Number(value);
}
const day = 86400000;
function iso(date) { return new Date(date).toISOString().slice(0,10); }
function board(value, caption, rows, stamp) {
  return {value: String(value), caption, rows: rows.map(([label, detail]) => ({label, detail: String(detail)})), stamp};
}
async function run(input) {
  const settings = input?.trmnl?.plugin_settings?.custom_fields_values || {};
  try {
    const now = new Date();
    const zone = input?.trmnl?.user?.time_zone_iana || 'UTC';
    const time = (d) => new Intl.DateTimeFormat('en-GB', {timeZone:zone, hour:'2-digit', minute:'2-digit',hourCycle:'h23'}).format(new Date(d));
    const date = (d) => new Intl.DateTimeFormat('en-GB', {timeZone:zone,day:'numeric',month:'short'}).format(new Date(d));
    const lat = number(settings.latitude ?? 51.5), lon = number(settings.longitude ?? -0.12);
    if (Math.abs(lat)>90 || Math.abs(lon)>180) throw Error('Invalid location');
    const nextState={};
    const result=await observe({nextState, settings, now, time, date, zone, lat, lon, state:input?.trmnl?.state || {}});
    if(Object.keys(nextState).length)result.trmnl_state=nextState;
    return result;
  } catch {
    return board('No reading', 'Check the recipe settings or try the next refresh.', [], 'Source unavailable');
  }
}

// Calendar days advance at local midnight, including on daylight-saving transitions.
function integerSetting(value, fallback, maximum) {
  if (value == null || value === '') return fallback;
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 0 && parsed <= maximum ? parsed : fallback;
}

function lessonForDay(elapsed, rhythm) {
  if (rhythm === 'daily') return {index: elapsed, review: false};
  if (rhythm === 'classic') {
    const review = elapsed % 4 === 3;
    return {index: elapsed - Math.floor(elapsed / 4) - (review ? 3 : 0), review};
  }
  const review = elapsed % 2 === 1;
  // For the first week, revisit yesterday. Then every new lesson returns seven days later.
  const studyDay = review ? elapsed - (elapsed >= 7 ? 7 : 1) : elapsed;
  return {index: Math.floor(studyDay / 2), review};
}

async function observe(c) {
  const local = new Intl.DateTimeFormat('en-CA', {
    timeZone: c.zone, year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(c.now);
  const today = Math.floor(Date.parse(local + 'T00:00:00Z') / day);
  const existing = Number.isInteger(c.state.first);
  const first = existing ? Math.min(today, c.state.first) : today;
  const elapsed = today - first;
  const offset = integerSetting(c.settings.offset, 0, DECK.length - 1);
  const requested = c.settings.rhythm;
  const previous = c.state.rhythm;
  const rhythm = !LEARNING ? 'daily' : ['spaced', 'daily', 'classic'].includes(requested)
    ? requested : previous || (existing ? 'classic' : 'spaced');
  const lesson = lessonForDay(elapsed, rhythm);

  // Upgrades carry forward the displayed card in the original 20-card deck.
  // A pace change keeps the current card, then follows the selected timetable.
  let shift = Number.isInteger(c.state.shift) ? c.state.shift : 0;
  if (LEARNING && existing && !previous) {
    const oldPosition = (lessonForDay(elapsed, 'classic').index + offset) % 20;
    shift = oldPosition - lesson.index - offset;
  } else if (LEARNING && previous && previous !== rhythm) {
    shift += lessonForDay(elapsed, previous).index - lesson.index;
  }
  const position = ((lesson.index + offset + shift) % DECK.length + DECK.length) % DECK.length;
  const [topic, question, answer, sourceIndex] = DECK[position];
  const [source, link] = SOURCES[sourceIndex] || [];
  const hour = Number(new Intl.DateTimeFormat('en-GB', {
    timeZone: c.zone, hour: '2-digit', hourCycle: 'h23'
  }).format(c.now));
  const reveal = integerSetting(c.settings.reveal, 16, 23);
  const hidden = LEARNING && c.settings.mode === 'scheduled' && hour < reveal;
  const stage = hidden ? 'Recall' : LEARNING ? (lesson.review ? 'Review' : 'Study') : ACTION ? 'Daily action' : 'Daily fact';
  const caption = hidden ? 'Answer appears after ' + String(reveal).padStart(2, '0') + ':00 local time.' : answer;
  return {
    ...board(question, caption, [], stage + ' · ' + (position + 1) + ' / ' + DECK.length),
    topic: hidden ? 'Recall' : topic,
    source: hidden ? 'Question' : source,
    link: hidden ? undefined : link,
    trmnl_state: LEARNING ? {first, rhythm, shift} : {first}
  };
}
