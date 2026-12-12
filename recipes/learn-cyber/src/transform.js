const SOURCES = [["NIST", "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#mfc"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#mfca"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#savedrecovery"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#out-of-band"], ["FTC", "https://consumer.ftc.gov/articles/how-recognize-and-avoid-phishing-scams"], ["FBI", "https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise"], ["CIS 2.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 5.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["Google Drive Help", "https://support.google.com/drive/answer/2494822?hl=en"], ["CIS 11.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 11.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-111", "https://csrc.nist.gov/pubs/sp/800/111/final"], ["FTC", "https://consumer.ftc.gov/articles/are-public-wi-fi-networks-safe-what-you-need-know"], ["Android Help", "https://support.google.com/android/answer/9431959?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/6294825?hl=en"], ["CIS 17.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 8.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#password"], ["FTC", "https://consumer.ftc.gov/articles/how-secure-your-home-wi-fi-network"], ["FTC", "https://consumer.ftc.gov/articles/how-remove-your-personal-information-you-get-rid-your-phone"], ["NIST SP 800-88", "https://csrc.nist.gov/pubs/sp/800/88/r2/final"], ["NIST SP 800-34", "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf"], ["CIS 8.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.6", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/how-websites-and-apps-collect-and-use-your-information"], ["NIST SP 800-30", "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf"], ["OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#passwordver"], ["CIS 4.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 10.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/how-secure-your-voice-assistant-protect-your-privacy"], ["FTC", "https://consumer.ftc.gov/articles/how-avoid-scam"], ["Android Help", "https://support.google.com/android/answer/9079129?hl=en"], ["CIS 4.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 10.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/securing-your-internet-connected-devices-home"], ["NIST CSF 2.0", "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf"], ["Android Help", "https://support.google.com/android/answer/6160491?hl=en"], ["CIS 1.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 4.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CISA", "https://www.cisa.gov/stopransomware/ransomware-guide"], ["CIS 9.6", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/how-secure-your-home-security-cameras"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#throttle"], ["FTC", "https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information"], ["CIS 1.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 4.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 9.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html"], ["FTC", "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams"], ["CIS 2.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 4.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 12.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 17.9", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#biometric_use"], ["CIS 2.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 6.1–6.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 13.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#sfotpa"], ["FTC", "https://consumer.ftc.gov/articles/how-recover-your-hacked-email-or-social-media-account"], ["CIS 2.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 5.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-207", "https://csrc.nist.gov/pubs/sp/800/207/final"], ["FTC", "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business"], ["CISA", "https://www.cisa.gov/sbom"], ["CIS 3.2", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 5.5", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 8.9", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 12.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams"], ["CISA", "https://www.cisa.gov/sites/default/files/2023-12/SbD-Alert-How-Software-Manufacturers-Can-Protect-Customers-by-Eliminating-Default-Passwords-508c_0.pdf#page=2"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#verifier-name-binding"], ["Mozilla Support", "https://support.mozilla.org/en-US/kb/common-myths-about-private-browsing"], ["CIS 6.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"], ["CIS 12.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SSDF", "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#bindexisting"], ["CIS 14.6", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/what-do-if-you-were-scammed"], ["FTC", "https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#loss-theft-damage-and-compromise"], ["Mozilla Support", "https://support.mozilla.org/en-US/kb/tips-assessing-safety-extension"], ["CIS 5.6", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 14.9", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#syncable-authenticators"], ["MDN", "https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security"], ["CISA", "https://www.cisa.gov/known-exploited-vulnerabilities-catalog"], ["CIS 8.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["FTC", "https://consumer.ftc.gov/articles/online-shopping"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#export"], ["CIS 7.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 8.12", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.3", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 16.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#s-5-2-10"], ["CIS 3.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.4", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["NIST SP 800-63B", "https://pages.nist.gov/800-63-4/sp800-63b.html#sessionreauthn"], ["CIS 3.8", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 11.1", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"], ["CIS 15.7", "https://www.cisecurity.org/controls/cis-controls-navigator/v8"]];
const DECK = [
["Unique passwords", "Unique passwords keep one leak from unlocking other accounts", "Use a different password for each account. If one service leaks its password, that same password cannot open your other accounts.", 0],
["Password managers", "Password managers take reuse out of the routine", "A password manager generates and stores unique passwords. Protect its vault with a strong master password and multi-factor authentication where offered.", 0],
["Multiple factors", "Two passwords still prove only knowledge", "Two passwords both demonstrate knowledge. A registered security key adds proof of possession, a different kind of evidence.", 1],
["Passkeys", "A passkey signs a fresh challenge", "A private key signs a challenge from the service. The service checks the signature against the public key registered to the account.", 2],
["Recovery", "Recovery codes work like spare keys", "Save unused recovery codes somewhere protected that you can reach without your usual sign-in device. Each code can grant access.", 3],
["Unexpected prompts", "Unexpected sign-in requests deserve a denial", "Deny a sign-in you did not start. Check recent activity in the official app and report the unexpected request.", 4],
["Phishing", "A parcel fee can be checked in the carrier’s app", "Open the carrier’s app or type its known address yourself. Check your shipment there before sharing payment details.", 5],
["Verification", "A payment change deserves an independent callback", "Call the supplier on a number you already have before changing payment details. The person requesting the change may control the number in the message.", 6],
["Updates", "A working device can still need a security fix", "Updates can repair security flaws as well as add features. Enable automatic updates where practical and restart when required.", 0],
["Support life", "Security support can end before a device wears out", "Newly discovered weaknesses may remain exposed. Plan a supported replacement or restrict what the device can access.", 7],
["Least privilege", "Ordinary accounts limit the cost of mistakes", "An ordinary login limits what a mistake or unwanted program can change. Use administrator access only for tasks that need it.", 8],
["Sharing", "Project access can outlive the project", "At project close, review who can open the files. Remove former collaborators and public links that no longer serve a purpose.", 9],
["Backups", "A test restore checks whether a file can be recovered", "Restore a sample into a separate location and open it. A successful backup notification alone cannot demonstrate a successful recovery.", 10],
["Separate copies", "An isolated backup can survive a shared failure", "A fault, theft or unwanted change can affect the original and connected copies together. An isolated copy gives recovery another route.", 11],
["Device encryption", "Disk encryption protects stored data", "On a lost laptop, encryption keeps stored files unreadable without the key. Protect the credentials that unlock the disk.", 12],
["Browser signals", "A deceptive website can use HTTPS", "HTTPS encrypts the connection to the domain in the address bar. Check the domain itself before entering a password or payment details.", 13],
["Permissions", "An app’s permissions should fit its job", "Match each permission to a feature you intend to use. Deny unnecessary access and review older grants in device settings.", 14],
["Session controls", "A borrowed computer can keep a session open", "Sign out. From your own device, review active sessions and revoke the borrowed computer’s session if it remains listed.", 15],
["Incident reporting", "A work password entered on a fake site needs prompt reporting", "If you type a work password into a suspicious page, tell your security team through its usual channel. They can help protect related accounts and sessions.", 16],
["Logs", "Synchronised clocks help reconstruct an incident", "Timestamps from different devices help responders order events. Keep clocks synchronised and record the time zone so those times can be compared.", 17],
["Passphrases", "Random words can form a strong passphrase", "Several independently chosen random words can make a long, hard-to-guess password. A familiar quotation is more predictable.", 18],
["Attachments", "A familiar sender can send a fraudulent invoice", "Check with the sender through a known channel before opening the file. A familiar account can send a fraudulent message.", 5],
["Remote management", "Home routers can often be managed locally", "If nobody administers your router from the internet, turn off remote management and change settings from the local network.", 19],
["Phone handover", "A checked backup comes before a factory reset", "Back up data you intend to keep and check you can access the copy. Then follow the manufacturer’s erasure instructions.", 20],
["Link audiences", "A shared link can travel beyond its first recipient", "With “anyone with the link” sharing, a recipient can forward access. Choose named recipients when only certain people should open the file.", 9],
["Media sanitisation", "Secure erasure depends on the storage medium", "Consider the type of media, data sensitivity and its next destination. Use a method appropriate to that combination.", 21],
["Recovery time", "A recovery time objective sets a deadline for restoring service", "A four-hour recovery time objective gives the team a target for returning the service to an acceptable level.", 22],
["Time sources", "Clock differences can reverse an apparent sequence", "Before comparing two devices’ logs, check their clock settings and time sources. Even a short offset can make the later event appear first.", 23],
["Vendor changes", "A supplier’s security can change after onboarding", "Its service, ownership or security practices can change. Review changes that affect data handling or operational dependence.", 24],
["Activity history", "Shared trackers can connect visits across shops", "Shared advertising or analytics services can track activity across sites and use it to personalise advertising.", 25],
["Residual risk", "Safeguards can leave residual risk", "Some risk can remain. Assess the remaining exposure and decide who is responsible for accepting or reducing it.", 26],
["Credential rotation", "A planned key change can keep a service running", "Install the replacement, check dependent jobs, then retire the old key. A leaked key calls for prompt containment.", 27],
["Password changes", "Suspected exposure is a reason to replace a password", "Replace a password that may have leaked. Changing an unexposed password on a calendar schedule can encourage predictable variations.", 28],
["Account warnings", "A saved bookmark gives you a way to check a subscription warning", "Open the service using your saved bookmark or app. Check the account there before acting on the message.", 5],
["Router updates", "Router firmware has its own update cycle", "Check the router or provider’s update settings. Router firmware needs security fixes too.", 19],
["Removable storage", "A phone reset leaves removable cards in place", "Check for a SIM and removable memory card. Remove them before giving the device to someone else.", 20],
["Folder inheritance", "Folder permissions can apply to files inside", "A folder’s sharing settings can grant access to files inside it. A restricted folder suits a smaller audience.", 9],
["Automatic locks", "An unattended workstation carries its user’s access", "An open session carries its user’s permissions. A screen lock requires the next person to authenticate.", 29],
["Recovery point", "A recovery point objective sets a target for tolerable data loss", "If a business can recreate one hour of orders, a one-hour recovery point objective sets the target for how recent a recoverable copy must be.", 22],
["Removable media", "Connecting a USB drive need not start a program", "Disable automatic execution from removable storage where supported. Follow the approved process before opening files from an unfamiliar drive.", 30],
["Incident roles", "Incidents need a coordinator and a backup", "Someone must organise decisions, assign work and keep responders informed. Agree on a backup person too.", 31],
["Accidental recording", "Background speech can wake a smart speaker", "A speaker can mistake background speech for its wake word. Review the account’s activity history to see which interactions it retained.", 32],
["Reassessment", "Moving a service online changes its exposure", "Its users, dependencies and exposure may have changed. Earlier assumptions can stop describing the new environment.", 26],
["Short-lived credentials", "Temporary jobs can use expiring credentials", "A credential with a short lifetime limits how long it can be reused after the intended work ends.", 27],
["Common passwords", "A long password can already be compromised", "It may match a list of common or compromised choices. Pick a fresh password rather than making a small variation.", 28],
["Urgency", "Pressure to stay on a call cuts verification time", "Pressure leaves less time to verify the story. End the call and contact the organisation through a number you already trust.", 33],
["Router firewall", "A router firewall filters traffic by rule", "Check the router’s firewall after setup or a factory reset. Its rules determine which network connections may pass.", 19],
["Screen locks", "A swipe alone does not lock a phone", "A swipe alone allows whoever holds the phone to open it. Use a PIN, pattern or password suited to the device.", 34],
["File ownership", "Sharing a file and owning it are different roles", "Check the owner and transfer control where needed. Shared access alone may leave continuity tied to a departing account.", 9],
["Device baseline", "A laptop baseline makes changes easier to spot", "A baseline applies expected safeguards consistently and gives support staff a reference when settings change.", 35],
["Dependencies", "A restored database can still depend on another service", "The application may also need identity, networking or other services. List these dependencies in the recovery plan.", 22],
["Malware detection", "Malware protection needs updates after installation", "Its detection engine and threat information change over time. Enable supported updates and check that protection remains active.", 36],
["Incident contacts", "An outage plan needs reachable contacts", "Keep an accessible, protected copy of essential contacts and confirm it periodically.", 37],
["Device features", "Unused connected features add maintenance", "Turn off remote controls and other connected features you never use. Each enabled feature adds another setting to maintain.", 38],
["Security profiles", "A target security profile helps prioritise gaps", "List the security outcomes your team achieves today and those it wants to achieve. Prioritise gaps according to how they affect its work.", 39],
["Source repositories", "Production passwords belong in a secret store", "Use an approved secret store or secure delivery mechanism. A password committed to source code can spread to copies and history.", 27],
["Password storage", "A slow, salted hash raises the cost of password guessing", "A unique salt separates users’ hashes. A deliberately costly hash makes each guess more expensive if the password database leaks.", 28],
["Gift cards", "A gift-card number can transfer real spending power", "Gift-card numbers can transfer spending power immediately. Treat a demand to pay an official this way as a scam.", 33],
["Connected appliances", "A smart appliance may outlast its security updates", "A long-lived appliance may depend on software. Find out whether updates are available and how they are delivered.", 38],
["Device location", "A lost-device service is worth checking before a phone goes missing", "While you still have your phone, confirm its lost-device service is enabled. Check that you can access the service from another device.", 40],
["Asset owners", "An equipment inventory needs an owner for each device", "Record who is responsible for each device. An owner can explain what it does and arrange repairs, updates or retirement.", 41],
["Unused services", "Unused server services still need maintenance", "A server feature nobody uses may still accept connections and need patches. Check for dependencies before disabling it.", 42],
["Backup protection", "Sensitive backups need their own access controls", "Restrict backup access according to the sensitivity of the original records. Encrypt sensitive copies and control who can restore them.", 43],
["Email filtering", "Mail filters can block unneeded attachment types", "Filtering unnecessary attachment types reduces exposure. Provide an approved way to transfer files the business genuinely needs.", 44],
["Tabletop exercises", "A tabletop exercise rehearses decisions", "Work through a fictional scenario together. Ask who decides, who communicates and which records or resources each step needs.", 45],
["Camera access", "Camera access can outlast a house move", "Review both the camera account and shared viewer permissions. Remove access that should have ended.", 46],
["Governance", "Accepting security risk is a leadership decision", "Leadership sets direction and assigns accountability. The decision depends on business impact as well as technical detail.", 39],
["Exposed keys", "An exposed API key can survive deletion from a project", "Revoke or rotate the key. Copies may already exist, so treat the original credential as exposed.", 27],
["Login limits", "Sign-in rate limits slow repeated guesses", "Limiting attempts reduces the number of guesses someone can try against an account over a given period.", 47],
["QR codes", "A replacement QR sticker can redirect a payment", "Read the destination in the scanner preview. If a payment code looks altered, find the official payment site independently.", 48],
["Default settings", "Shared factory logins leave a device exposed", "Shared or predictable factory credentials can leave control open to others. Set a unique credential during setup.", 38],
["Remote erasure", "Erasing a missing Android phone can end location tracking", "Erasure removes data from the phone. You generally lose the ability to locate it through Find Hub afterward.", 40],
["Unknown devices", "An unknown network device needs identification", "Establish whether it belongs there. Use the organisation’s process to remove or isolate unauthorised equipment.", 49],
["Local firewall", "A laptop firewall travels with the laptop", "The laptop may join networks outside company control. Its own firewall can continue filtering incoming connections there.", 50],
["Immutable copies", "Write protection can preserve a recovery point", "A protected version resists alteration or deletion during its retention period. It can preserve an earlier recovery point.", 43],
["DNS filtering", "Protective DNS can block known harmful domains", "It can block resolution of domains on its threat lists. Newly created or unlisted domains may still resolve.", 51],
["Incident follow-up", "Recovery leaves lessons for the next response", "Review what happened, where response slowed and which changes would reduce recurrence. Assign owners to follow-up work.", 52],
["PIN choices", "Two random digits multiply possible PINs by a hundred", "Four digits allow 10,000 combinations. Six allow a million. A predictable choice such as a sequence makes poor use of that space.", 34],
["Recovery feedback", "Frontline staff can spot gaps after recovery", "They can identify functions still missing or degraded. Use feedback to verify recovery and improve the next response.", 39],
["Idle timeouts", "Idle timeouts limit abandoned sessions", "An idle timeout limits how long an abandoned session stays usable. It helps when someone walks away without signing out.", 53],
["Security questions", "Personal history can be a weak recovery secret", "Personal history may be public. Prefer a stored recovery code or a second registered authenticator where the service supports one.", 28],
["Fake support", "A pop-up can impersonate technical support", "Close the alert. If you need support, find the vendor yourself through its official support site.", 54],
["Retired devices", "Forgotten smart devices can stay connected", "A connected device can remain reachable long after you stop updating it. Disconnect devices you no longer use.", 38],
["Tracking pixels", "A tiny image request can register a visit", "When a browser loads a tracking pixel, it contacts the image host. The host can use that request to record activity.", 25],
["Software inventory", "A software inventory locates products that need a fix", "A software inventory identifies installed products and versions. It helps find the devices that need the fix.", 55],
["Guest accounts", "Unused guest accounts can often be disabled", "Disable unused guest accounts where the device supports it. An account nobody needs can still provide a way to sign in.", 56],
["Alternate work", "A manual fallback can keep essential work moving", "A rehearsed alternative can keep essential work moving until systems return. Include how to reconcile the records afterward.", 22],
["Network maps", "A current network diagram helps trace outages", "A current network diagram shows important devices, links and dependencies. Update it when the layout changes.", 57],
["Reporting thresholds", "Clear incident criteria make escalation easier", "Clear criteria help staff escalate events consistently. Include a route to ask for help when the situation is uncertain.", 58],
["Lost phone message", "A locked phone can show return details", "Where supported, display return contact details while keeping the device locked. Choose a contact you can reach without the lost phone.", 40],
["Incident detection", "Detection and response serve different purposes", "Detection identifies and analyses signs of an incident. Response coordinates decisions and action once an incident is identified.", 39],
["Absolute timeouts", "An active session can still expire", "A service can expire a session after a fixed period even while it is active. This limits how long one login can grant access.", 53],
["Biometrics", "A biometric security key can check a fingerprint locally", "The key checks the fingerprint locally before allowing use. The website can verify a signature without receiving the fingerprint.", 59],
["Remote support", "Remote support grants access to a live device", "Remote access can expose files and account sessions. Seek help through a trusted support provider you contact yourself.", 54],
["Camera placement", "An indoor camera’s location affects privacy", "Think through what a remote viewer could see or hear. Choose the location and viewing permissions accordingly.", 46],
["Device fingerprints", "A browser can be recognised without a cookie", "A combination of browser and device characteristics can distinguish it from others. This is called fingerprinting.", 25],
["Unapproved software", "Unapproved work software creates support obligations", "It may handle company data or require updates nobody owns. Use the approval process so the organisation can support it.", 60],
["Access lifecycle", "Role changes can leave old permissions behind", "When someone moves from finance to design, grant access for the new role and remove payroll permissions they no longer need.", 61],
["Recovery drills", "A successful restore can still be too slow", "A successful restore may still be too slow for the business. Compare measured recovery time with the agreed objective.", 22],
["Network segmentation", "Payment devices and visitors can use separate networks", "Separate segments can limit which systems communicate. Apply rules between them to protect payment operations.", 62],
["Familiar voices", "A familiar voice can carry a fraudulent request", "If a relative appears to call asking for emergency money, call back on their usual number. If they cannot be reached, check with another family member.", 63],
["Link expiry", "Temporary file access can have an expiry", "Set an expiry when sharing a file with a temporary collaborator, if supported. Otherwise schedule a reminder to remove their access.", 9],
["Stakeholders", "A booking outage affects people beyond IT", "Identify affected staff, customers and suppliers. Use the response plan to share information each group needs.", 39],
["Logout", "Signing out should end the server session", "Invalidate the session on the server and clear the browser’s session token. A leftover copy should no longer grant access.", 53],
["Authenticator apps", "Time-based codes change as the clock advances", "A time-based authenticator combines a shared secret with the time. The service accepts codes within a short time window.", 64],
["Forwarding rules", "Mail forwarding can survive account recovery", "An unwanted rule could still copy new messages elsewhere. Remove unfamiliar forwarding addresses and filters.", 65],
["Camera logs", "Camera access records can reveal unexpected viewers", "Compare the camera’s viewing history with the people allowed to watch. An unfamiliar viewer or time is a reason to investigate.", 38],
["Ad settings", "Disabling personalised ads changes how ads are selected", "The ads you see may depend less on your activity. You can still receive ads and other forms of tracking may continue.", 25],
["Approved applications", "A kiosk can restrict the apps it runs", "Allow only the applications it needs. An approved list makes unexpected programs harder to run.", 66],
["Dormant accounts", "A dormant account may belong to someone who left", "Check who owns an inactive account and whether anyone still needs it. Disable accounts whose access is no longer authorised.", 67],
["Recovery plans", "Changing providers changes the recovery plan", "Update the recovery plan and exercise its new steps. Old access details, dependencies or restore procedures may no longer work.", 22],
["Zero trust", "An office network is only one part of an access decision", "Access decisions should consider the user, device and requested resource, even when the connection starts inside the office.", 68],
["Caller ID", "A bank’s name on caller ID can be forged", "Caller ID can be spoofed. For a sensitive request, end the call and use the number on your bank card or its official app.", 33],
["Copier storage", "A leased copier can retain documents", "Some digital copiers store documents internally. Check the device’s storage and agree on secure removal before handover.", 69],
["Software ingredients", "A software bill of materials lists components", "A software bill of materials identifies components in a product. If a supplier announces a flaw, the list can help you check whether it is relevant.", 70],
["Cookie protection", "A Secure cookie travels over an encrypted connection", "The Secure attribute tells a browser to send the cookie only over secure connections. This keeps session credentials out of ordinary HTTP requests.", 53],
["Code secrecy", "A caller can use a sign-in code immediately", "Keep it private. A real-time code can authorise a sign-in while the caller is still on the line.", 4],
["Recovery contacts", "Recovery contacts can change during an account takeover", "After recovering an account, check the phone numbers and email addresses used for recovery. Remove any you do not recognise.", 65],
["Camera encryption", "Remote camera viewing needs an encrypted connection", "Choose a camera and service that encrypt the video connection. Also secure the account allowed to watch it.", 46],
["Cookies", "Clearing cookies can end a browser session", "A cookie can carry an identifier for your signed-in session. Removing it makes the browser lose that identifier.", 25],
["Data inventory", "Customer data can have copies across several services", "Start with a data inventory covering devices, cloud services and backups. Include who owns each collection.", 71],
["Service accounts", "A service account needs a human owner", "Assign an owner and document its purpose. Review its permissions and whether the job still needs it.", 72],
["External logs", "Off-device logs can survive a local failure", "Keep important logs on a separate protected system. That copy may still be available if the original device fails or its records change.", 73],
["Network administration", "Router settings and credentials need protection in transit", "Use an encrypted management connection when changing network settings. It protects the administrator’s credentials and the settings sent to the device.", 74],
["Prize fees", "A fee to release a prize is a scam signal", "A demand for payment to release a prize is a scam. Keep your money and personal details.", 75],
["Paper collection", "A printer tray is a document access point", "Control access to sensitive printouts. Collect them promptly or use a printing arrangement that limits who can retrieve them.", 69],
["Secure defaults", "Restrictive defaults protect a fresh installation", "Many users keep the defaults. Starting with limited access reduces exposure before the owner has configured the product.", 76],
["Browser scripts", "HttpOnly keeps a cookie out of ordinary page scripts", "It prevents ordinary page scripts from reading the cookie directly, reducing one route by which its value could be exposed.", 53],
["Phishing resistance", "Passkeys are bound to the intended service", "A passkey is bound to a service’s domain. A lookalike domain cannot request a signature from that service’s passkey.", 77],
["Contact warnings", "An account takeover can put friends at risk", "If your account sent a fake request for money, warn your contacts through a separate channel. Tell them which message to disregard.", 65],
["Voice recordings", "Smart speakers can retain recordings or transcripts", "The linked account may retain a recording or transcript. Check its history and deletion settings.", 32],
["Private browsing", "Private browsing limits local history", "Sites you visit and network operators may still observe activity. Private mode mainly limits what the browser retains locally.", 78],
["Data minimisation", "An unnecessary form field creates avoidable exposure", "If a booking form asks for a birth date nobody needs, remove that field. Collecting fewer details limits the records that could be exposed.", 69],
["Role-based access", "Role-based access makes permissions consistent", "Define a cashier role with the required permissions. Assign the role instead of building a different access list for each person.", 79],
["Sensitive logs", "Diagnostic logs can accidentally store secrets", "Keep passwords, access tokens and other secrets out. A diagnostic record can become a second place those secrets are exposed.", 80],
["Remote work", "Remote work needs an approved access route", "Use the organisation’s approved remote-access service and sign-in controls. It can apply the same access rules to remote users.", 81],
["Search adverts", "Support adverts can impersonate the real company", "An advert may impersonate the company. Start from the product’s official website or documentation.", 54],
["Sensitive requests", "A known caller may lack permission to receive a record", "Verify both the requester’s identity and their authority to receive the information before releasing it.", 69],
["Release integrity", "A publisher can help users verify a software release", "Verify a download using the publisher’s trusted signature or checksum instructions. A matching filename alone cannot establish its origin.", 82],
["Routine activity", "Successful sign-ins can matter in an investigation", "A successful login or privilege change can matter during an investigation. A failure-only record may omit the important event.", 80],
["Backup authenticators", "A spare registered key provides a recovery route", "If the service supports multiple keys, register a spare before you need it. Store it separately from the key you carry.", 83],
["Email recovery", "A mailbox can unlock other accounts", "Other services may send password resets there. Control of the mailbox can open recovery routes into those accounts.", 65],
["Speaker accounts", "Linked services extend a smart speaker’s reach", "Linked services may expose calendars, messages or purchases to voice commands. Keep only the connections you intend.", 32],
["Private downloads", "Downloads can survive a private browsing session", "A downloaded file you saved can remain on the device. Closing the window does not erase that file.", 78],
["Retention", "Old exports need a retention period", "Keeping unnecessary copies adds exposure. Set a retention period that matches the purpose and applicable requirements.", 69],
["Access reviews", "Payroll access needs periodic review", "Ask the payroll manager to review who can open the payroll system. They can spot former staff or colleagues whose responsibilities have changed.", 79],
["Event context", "A log entry needs context to explain an event", "Record the time, action, relevant identity and outcome. Include enough context to explain the event without recording secrets.", 80],
["Lost equipment", "A missing locked tablet still merits a report", "Report a lost work tablet promptly. The team can assess the data, revoke access or use available device-management features.", 84],
["Payment recovery", "Fast reporting can help after a scam payment", "Tell the bank or payment service immediately. Ask whether it can stop or reverse the payment and protect the account.", 85],
["Evidence handling", "Cleanup can change evidence of an incident", "The original records can help establish what happened. Coordinate preservation before cleanup changes or destroys them.", 86],
["Issue intake", "A published security contact gives reports a destination", "It gives people a reliable route to report a concern privately and helps the team route it to someone who can act.", 82],
["Overlogging", "Too much logging can obscure useful events", "Excessive noise can obscure useful events and expose sensitive data. Choose records that support a clear purpose.", 80],
["Lost authenticators", "A lost security key can be revoked", "Use a backup sign-in or the provider’s recovery process to revoke the missing key. Register a replacement from a trusted session.", 87],
["Unsent messages", "Messages you never sent can signal impersonation", "Someone may be using your account or impersonating you. Review account activity through the official service.", 65],
["Microphone controls", "A physical microphone control can mute a smart speaker", "Use its physical microphone control where available. Check the device’s indicator to confirm its listening state.", 32],
["Browser extensions", "An extension can request access across many sites", "Some permissions allow access to data on many sites. Check whether that access fits the feature you want.", 88],
["Paper records", "A printed customer list still needs protection", "Store it securely while required. Follow the organisation’s secure disposal process once the need ends.", 69],
["Central accounts", "An identity directory can centralise access changes", "Administrators can change access in one place for connected services. Check separately for apps outside the directory.", 89],
["Correlation IDs", "An interaction ID connects events across services", "Give the interaction an identifier and record it in related events. This links the steps even when different systems handle them.", 80],
["New software training", "Security training works best with realistic job scenarios", "Payroll staff and developers make different security decisions. Give each role practice with situations they are likely to encounter.", 90],
["Unwanted texts", "Unwanted texts can be reported without a reply", "Use your device’s junk-reporting option or your carrier’s reporting route. Avoid interacting with the sender or its links.", 91],
["Breach scope", "The exposed fields shape the response to a breach", "Identify exactly which fields and which people were affected. A list of names presents different risks from a list with credentials.", 86],
["Root causes", "A recurring software flaw can have a common cause", "Investigate the underlying design or process and check related components. One patch may fix only the first example.", 82],
["Clean recovery", "A backup can contain compromised files", "A recovery copy may contain compromised files or changes. Check the copy and restore into a trusted environment.", 43],
["Synced credentials", "Some passkeys can sync to a replacement phone", "Some credential managers sync encrypted passkeys across devices. Protect the account and recovery methods that control that sync.", 92],
["Sender names", "An email display name can hide a different sender", "Display names can be copied. A small change in the actual domain can reveal an impersonator even when the name looks familiar.", 6],
["Location access", "Location access can be limited to active app use", "Permission while you use the app may suffice. Background access allows collection even when you are doing something else.", 14],
["Certificate warnings", "A certificate warning signals a connection problem", "The browser cannot establish its usual trust in the connection. Avoid entering sensitive data until the cause is resolved.", 93],
["Physical access", "Retired office equipment can still contain data", "Retired devices can still contain data. Restrict access until their storage has been appropriately sanitised.", 69],
["Patch priorities", "Known exploitation can guide patch priorities", "CISA’s KEV catalogue records vulnerabilities known to have been exploited. Match its entries to software you actually operate.", 94],
["Log capacity", "A full log collector can stop recording events", "A full destination can stop accepting events. Size it for the planned retention period and watch for collection failures.", 95],
["Outsourced services", "A supplier inventory helps trace dependencies", "Record which supplier runs each service, who manages the relationship and how to reach them during an outage.", 96],
["Checkout records", "Purchase records help resolve a disputed charge", "Save the order confirmation, seller details and payment record. They help if the item never arrives or the charge is wrong.", 97],
["Public updates", "A useful incident update gives people a next step", "State what is known, what steps people can take and where to find verified updates. Correct details as evidence changes.", 86],
["Development access", "Software release settings affect every recipient", "Limit who can change the settings used to build and publish software. Review changes that could affect the files users receive.", 82],
["Recovery sequence", "Recovery includes addressing the original exposure", "Before reconnecting a restored system, check that the original exposure has been addressed. Watch for signs that the same problem is returning.", 43],
["Device-bound keys", "A device-bound passkey stays on one authenticator", "Its private key stays on that authenticator. Prepare another sign-in or recovery method in case the device is lost.", 98],
["Router passwords", "Joining Wi-Fi and changing router settings are separate permissions", "The Wi-Fi password lets devices join the network. The administrative password lets someone change router settings. Set unique credentials for each.", 19],
["One-time permissions", "A single scan can use one-time camera access", "An app can scan a receipt with one-time camera permission. On supported devices it must ask again after that permission expires.", 14],
["Traffic integrity", "TLS detects tampering in transit", "TLS checks the integrity of data exchanged over an encrypted connection. A change in transit makes the affected data fail verification.", 93],
["Work travel", "Travelling with fewer records limits possible loss", "A lost device then exposes fewer records. Carry only the information the work requires.", 69],
["Application updates", "Applications can need patches after the operating system updates", "Browsers, office tools and other installed applications have their own update cycles. Include them in patch management.", 99],
["Cloud logs", "Cloud audit logs can help explain a missing file", "If a shared file disappears, the cloud service’s audit log may show a deletion or access change. Check how long the provider keeps those records.", 100],
["Vendor priorities", "A payroll supplier warrants a closer security review", "A payroll host handles sensitive records and may support a critical process. Classify each supplier by its access and the impact of an outage.", 101],
["Seller reviews", "A star rating alone offers little assurance", "Ratings and reviews can be manipulated. Compare independent sources and look for a pattern in recent complaints.", 97],
["Independent channel", "A breach notice can itself be an impersonation", "Use the organisation’s known website or contact details. Fraudulent messages can imitate a real breach notification.", 86],
["Test environments", "Separate test systems protect live customer work", "Experiments and failures in development should not affect production. Separate their data, access and operating environments.", 102],
["Access boundaries", "Authentication and authorisation answer different questions", "Sign-in verifies control of an account. Opening a particular record also requires permission for that account to read it.", 68],
["Local PINs", "A laptop PIN can unlock a credential locally", "An activation PIN can unlock a credential on the device. The credential then proves possession to the service.", 103],
["Guest Wi-Fi", "An isolated guest network separates visitors’ devices", "A properly isolated guest network provides internet access while keeping private devices on a separate network.", 19],
["Approximate location", "Approximate location can be enough for a forecast", "A broad area can supply useful weather without granting the app your precise position.", 14],
["Encryption boundaries", "A TLS server can read the data it receives", "The server can read data at its end of a TLS connection. Keeping a message private from the service requires end-to-end encryption.", 93],
["Data labels", "A confidential label points to handling rules", "A classification tells people which handling and sharing rules apply. A label only helps if those rules are followed.", 104],
["Recovery copies", "Separate backup permissions protect recovery copies", "If everyday access is compromised, separate permissions can keep an intruder from deleting every recovery copy.", 43],
["Log access", "Diagnostic records need controlled access", "Logs may contain identities and sensitive operational details. Limit readers to people who need that information.", 80],
["Supplier contracts", "Incident reporting expectations belong in supplier contracts", "Put reporting expectations and contact arrangements in the contract so both sides know how to respond.", 105],
["Seller details", "A cheap offer deserves a check on the seller", "Check who is selling, the total cost and the return terms. A familiar product photo alone says little about the seller.", 97],
["Threats", "A threat can take advantage of a weakness", "A threat is something that could cause harm. A weakness is a condition it might take advantage of.", 26],
["Secret ownership", "API credentials need accountable owners", "Assign an owner who knows what uses each key, how to replace it and when to revoke it.", 27],
["Fresh verification", "An email-address change can trigger fresh verification", "The change affects who can recover the account. Fresh verification helps protect it if someone has taken over an open session.", 106],
["Wi-Fi encryption", "WEP is obsolete Wi-Fi encryption", "Use WPA3 Personal where supported or WPA2 Personal. Replace equipment that only supports obsolete encryption.", 19],
["Unused apps", "Unused apps can keep permissions", "They may retain permissions for data or sensors. Remove unused apps or review and revoke their grants.", 14],
["File roles", "Comment access can allow feedback without direct edits", "Give reviewers commenter access where supported. They can leave feedback on a document while direct editing stays restricted.", 9],
["Information flows", "A data-flow map records destinations and purposes", "Record what moves, its destination and its purpose. This reveals which systems depend on the same customer information.", 107],
["Recovery order", "Dependencies shape the order of recovery", "Start with services needed for critical work and the systems they depend on. Document the order before an outage.", 108],
["Log integrity", "Older audit records need protection against changes", "If records can be edited without detection, investigators cannot trust their sequence. Protect records and monitor access.", 80],
["Supplier offboarding", "Ending a contract includes ending access", "Revoke the supplier’s access and arrange return or deletion of data as agreed. Check connected services as well as accounts.", 109],
["Public Wi-Fi", "HTTPS protects banking traffic on shared Wi-Fi", "On shared Wi-Fi, HTTPS encrypts the connection to the site you open. Use your bank’s official app or check its domain before signing in.", 13],
["Likelihood and impact", "Impact matters alongside likelihood", "Consider the consequences for people and critical operations. Likelihood alone does not describe the risk.", 26],
["Scoped credentials", "A reporting key can be limited to reading invoices", "Grant only the operations and resources the app needs. A narrow credential limits damage if it is exposed.", 27]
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

// A deterministic Fisher–Yates shuffle keeps only a small seed in saved state.
function permutation(size, seed, cycle) {
  let state = (seed + Math.imul(cycle, 0x9e3779b9)) >>> 0;
  const order = Array.from({length: size}, (_, i) => i);
  for (let i = size - 1; i > 0; i--) {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = Math.imul(state ^ state >>> 15, state | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    const random = ((value ^ value >>> 14) >>> 0) / 4294967296;
    const j = Math.floor(random * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

function positionAt(dayIndex, state) {
  const {size, seed, order, opening} = state;
  if (order === 'published') return (dayIndex + opening) % size;
  const cycle = Math.floor(dayIndex / size);
  const cards = permutation(size, seed, cycle);
  if (!cycle && opening >= 0 && opening < size) {
    const i = cards.indexOf(opening);
    [cards[0], cards[i]] = [cards[i], cards[0]];
  }
  if (cycle && dayIndex % size < 2) {
    const last = cycle === 1 ? positionAt(size - 1,state) : permutation(size,seed,cycle-1)[size-1];
    if (cards[0] === last) [cards[0],cards[1]] = [cards[1],cards[0]];
  }
  return cards[dayIndex % size];
}

function previousPosition(elapsed, state, offset) {
  if (!LEARNING) return (elapsed + offset) % 16;
  const rhythm = state.rhythm || 'classic';
  let lesson = elapsed;
  if (rhythm === 'spaced') {
    const studyDay = elapsed % 2 ? elapsed - (elapsed >= 7 ? 7 : 1) : elapsed;
    lesson = Math.floor(studyDay / 2);
  } else if (rhythm === 'classic') {
    lesson = elapsed - Math.floor(elapsed / 4) - (elapsed % 4 === 3 ? 3 : 0);
  }
  const size = state.rhythm ? DECK.length : 20;
  return ((lesson + offset + (state.shift || 0)) % size + size) % size;
}

async function observe(c) {
  let today;
  try {
    const parts = new Intl.DateTimeFormat('en', {
      timeZone: c.zone, year: 'numeric', month: 'numeric', day: 'numeric'
    }).formatToParts(c.now);
    const calendar = Object.fromEntries(parts.map(part => [part.type, part.value]));
    today = Math.floor(Date.UTC(+calendar.year, +calendar.month - 1, +calendar.day) / day);
  } catch {
    today = Math.floor(c.now.getTime() / day);
  }
  const size = DECK.length;
  const order = c.settings.order === 'published' ? 'published' : 'shuffle';
  const inputOffset = Number(c.settings.offset);
  const offset = Number.isInteger(inputOffset) && inputOffset >= 0 && inputOffset < size ? inputOffset : 0;
  const prior = c.state;
  let state = prior;

  if (prior.size !== size || prior.order !== order || (order === 'published' && prior.offset !== offset)) {
    let opening = order === 'published' ? offset : -1;
    if (order === 'shuffle' && prior.order && (prior.size !== size || prior.order !== order)) {
      opening = positionAt(Math.max(0,today-prior.start),prior);
    } else if (order === 'shuffle' && !prior.order && Number.isInteger(prior.first)) {
      opening = previousPosition(Math.max(0,today-prior.first),prior,offset);
    }
    const seed = Number.isInteger(prior.seed) ? prior.seed : Math.floor(Math.random()*4294967296);
    state = {start:today, size, order, offset, opening, seed};
  }
  const position = positionAt(Math.max(0,today-state.start),state);
  const [topic,title,body,sourceIndex] = DECK[position];
  const [source,link] = SOURCES[sourceIndex];
  const label = ACTION ? 'Daily action' : 'Daily fact';
  return {...board(title,body,[],label+' · '+(position+1)+' / '+size), topic,source,link,trmnl_state:state};
}
