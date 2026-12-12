const SOURCES = [["Google Account Help", "https://support.google.com/accounts/answer/183723?hl=en"], ["Google Drive Help", "https://support.google.com/drive/answer/7166529?hl=en"], ["Apple Support", "https://support.apple.com/en-gb/guide/mac-help/mh11784/mac"], ["Microsoft Support", "https://support.microsoft.com/en-us/windows/experience/backup-recovery/backup-and-restore-with-file-history"], ["Apple Support", "https://support.apple.com/en-gb/guide/mac-help/mchla1b1e1fe/mac"], ["Chrome Help", "https://support.google.com/chrome/answer/95414?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/3067630?hl=en"], ["US FTC", "https://consumer.ftc.gov/consumer-alerts/2026/01/how-handle-unexpected-calls-claim-your-money-risk"], ["Apple Support", "https://support.apple.com/en-gb/guide/personal-safety/ips0d7a5df82/web"], ["ASUS Networking", "https://www.asus.com/event/network/EOL-product/"], ["Apple Support", "https://support.apple.com/en-gb/guide/iphone/iph7c3d96bab/ios"], ["Google Account Help", "https://support.google.com/accounts/answer/1187538?hl=en"], ["Chrome Help", "https://support.google.com/chrome/answer/2664769?hl=en"], ["Chrome Help", "https://support.google.com/chrome/answer/6130773?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/7682439?hl=en"], ["Microsoft Support", "https://support.microsoft.com/en-us/office/collab-files/remove-hidden-data-and-personal-information-by-inspecting-documents-presentations-or-workbooks"], ["CIS 1.1", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Chrome Help", "https://support.google.com/chrome/answer/114662?hl=en"], ["Google Drive Help", "https://support.google.com/drive/answer/2494822?hl=en"], ["Bitwarden Help", "https://bitwarden.com/help/generator/"], ["GitHub Docs", "https://docs.github.com/en/account-and-profile/how-tos/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address"], ["US FTC", "https://consumer.ftc.gov/articles/online-shopping"], ["US FTC", "https://consumer.ftc.gov/articles/how-secure-your-home-wi-fi-network"], ["Signal Support", "https://support.signal.org/hc/en-us/articles/360007320551"], ["Google Account Help", "https://support.google.com/accounts/answer/13548313?hl=en"], ["Apple Support", "https://support.apple.com/en-us/120340"], ["Google Account Help", "https://support.google.com/accounts/answer/465?hl=en"], ["Gmail Help", "https://support.google.com/mail/answer/2819488?hl=en"], ["PlayStation Support", "https://www.playstation.com/en-gb/support/account/ps5-parental-controls-spending-limits/"], ["CIS 2.2", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Chrome Help", "https://support.google.com/chrome/answer/3220216?hl=en"], ["Google Drive Help", "https://support.google.com/drive/answer/2494893?hl=en"], ["CIS 5.4", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Bitwarden Help", "https://bitwarden.com/help/vault-timeout/"], ["GitHub Docs", "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/viewing-and-managing-your-sessions"], ["Signal Support", "https://support.signal.org/hc/en-us/articles/6712070553754"], ["Chrome Help", "https://support.google.com/chrome/answer/95472?hl=en"], ["CIS 5.5", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Apple Support", "https://support.apple.com/en-us/102631"], ["Gmail Help", "https://support.google.com/mail/answer/10957?hl=en"], ["CIS 6.2", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Chrome Help", "https://support.google.com/chrome/answer/95759?hl=en"], ["GitHub Docs", "https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps"], ["CIS 3.4", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Google Drive Help", "https://support.google.com/drive/answer/2494892?hl=en"], ["Apple Support", "https://support.apple.com/en-us/101593"], ["YouTube Help", "https://support.google.com/youtube/answer/9483359?hl=en"], ["Chrome Help", "https://support.google.com/chrome/answer/95647?hl=en"], ["CIS 8.4", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Gmail Help", "https://support.google.com/mail/answer/138350?hl=en"], ["Google Drive Help", "https://support.google.com/drive/answer/2409045?hl=en"], ["Bitwarden Help", "https://bitwarden.com/help/export-your-data/"], ["CIS 11.5", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Chrome Help", "https://support.google.com/chrome/answer/9890866?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/13533235?hl=en"], ["Apple Support", "https://support.apple.com/en-us/108366"], ["CIS 9.6", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Google Drive Help", "https://support.google.com/drive/answer/2375102?hl=en"], ["Chrome Help", "https://support.google.com/chrome/answer/95606?hl=en"], ["GitHub Docs", "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens"], ["US FTC", "https://consumer.ftc.gov/articles/fake-prize-sweepstakes-and-lottery-scams"], ["CIS 3.9", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Signal Support", "https://support.signal.org/hc/en-us/articles/360007060632"], ["Gmail Help", "https://support.google.com/mail/answer/6579?hl=en"], ["PlayStation Support", "https://www.playstation.com/en-gb/support/account/privacy-settings-psn/"], ["Chrome Help", "https://support.google.com/chrome/answer/142893?hl=en"], ["Google Calendar Help", "https://support.google.com/calendar/answer/37082?hl=en"], ["CIS 14.6", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Apple Support", "https://support.apple.com/guide/iphone/iph1b6c664b7/ios"], ["Bitwarden Help", "https://bitwarden.com/help/two-step-recovery-code/"], ["US FTC", "https://consumer.ftc.gov/articles/what-do-if-you-were-scammed"], ["CIS 15.7", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Signal Support", "https://support.signal.org/hc/en-us/articles/360007320771"], ["CIS 12.4", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Gmail Help", "https://support.google.com/mail/answer/8253?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/6179507?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/7026266?hl=en"], ["Apple Support", "https://support.apple.com/en-gb/guide/iphone/iph42f0b2d53/ios"], ["Bitwarden Help", "https://bitwarden.com/help/reports/"], ["Bitwarden Help", "https://bitwarden.com/help/emergency-access/"], ["GitHub Docs", "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/reviewing-your-ssh-keys"], ["US FTC", "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams"], ["CIS 6.8", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Google Calendar Help", "https://support.google.com/calendar/answer/34580?hl=en"], ["Android Help", "https://support.google.com/android/answer/9431959?hl=en"], ["Signal Support", "https://support.signal.org/hc/en-us/articles/360007059792"], ["CIS 3.7", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Google Calendar Help", "https://support.google.com/calendar/answer/13159188?hl=en"], ["CIS 10.3", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["GitHub Docs", "https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/reviewing-your-security-log"], ["FBI", "https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise"], ["Microsoft Support", "https://support.microsoft.com/en-us/windows/security/protect-your-pc-from-ransomware"], ["Microsoft Support", "https://support.microsoft.com/en-us/windows/security/threat-malware-protection/virus-and-threat-protection-in-the-windows-security-app."], ["Gmail Help", "https://support.google.com/mail/answer/8151?hl=en"], ["CIS 15.1", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Signal Support", "https://support.signal.org/hc/en-us/articles/360038443071"], ["YouTube Help", "https://support.google.com/youtube/answer/157177?hl=en"], ["Android Help", "https://support.google.com/android/answer/13530434?hl=en"], ["CIS 8.10", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Bitwarden Help", "https://bitwarden.com/help/about-collections/"], ["GitHub Docs", "https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches"], ["US FTC", "https://consumer.ftc.gov/consumer-alerts/2023/03/scammers-use-ai-enhance-their-family-emergency-schemes"], ["Google Account Help", "https://support.google.com/accounts/answer/3036546?hl=en"], ["CIS 11.1", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["YouTube Help", "https://support.google.com/youtube/answer/3127309?hl=en"], ["Android Help", "https://support.google.com/android/answer/6160491?hl=en"], ["Gmail Help", "https://support.google.com/mail/answer/7674059?hl=en"], ["Google Maps Help", "https://support.google.com/maps/answer/2622947?hl=en"], ["US FTC", "https://consumer.ftc.gov/articles/how-secure-your-voice-assistant-protect-your-privacy"], ["Signal Support", "https://support.signal.org/hc/en-us/articles/360007060072"], ["CIS 17.7", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["Bitwarden Help", "https://bitwarden.com/help/uri-match-detection/"], ["Charity Commission", "https://www.gov.uk/find-charity-information"], ["YouTube Help", "https://support.google.com/youtube/answer/95725?hl=en"], ["CIS 17.8", "https://www.cisecurity.org/controls/cis-controls-navigator"], ["GitHub Docs", "https://docs.github.com/en/apps/oauth-apps/using-oauth-apps/reviewing-your-authorized-oauth-apps"], ["Android Help", "https://support.google.com/android/answer/2819582?hl=en"], ["US FTC", "https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business"], ["Google Maps Help", "https://support.google.com/maps/answer/7326816?hl=en"], ["Bitwarden Help", "https://bitwarden.com/help/create-send/"], ["GitHub Docs", "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners"], ["HMRC", "https://www.gov.uk/guidance/report-suspicious-activity-happening-in-an-hmrc-online-account"], ["Google Maps Help", "https://support.google.com/maps/answer/6258979?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/6294825?hl=en"], ["GitHub Docs", "https://docs.github.com/en/authentication/securing-your-account-with-two-factor-authentication-2fa/configuring-two-factor-authentication-recovery-methods"], ["Google Photos Help", "https://support.google.com/photos/answer/9789702?hl=en"], ["US FTC", "https://consumer.ftc.gov/consumer-alerts/2023/12/scammers-hide-harmful-links-qr-codes-steal-your-information"], ["GitHub Docs", "https://docs.github.com/en/code-security/dependabot/dependabot-alerts/about-dependabot-alerts"], ["US FTC", "https://consumer.ftc.gov/articles/what-know-about-credit-freezes-and-fraud-alerts"], ["Android Help", "https://support.google.com/android/answer/7680439?hl=en"], ["Gmail Help", "https://support.google.com/mail/answer/145919?hl=en"], ["Google Photos Help", "https://support.google.com/photos/answer/6153599?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/46526?hl=en"], ["Microsoft Support", "https://support.microsoft.com/en-us/windows/security/encryption/find-your-bitlocker-recovery-key"], ["US FTC", "https://www.ftc.gov/business-guidance/resources/data-breach-response-guide-business"], ["Google Play Help", "https://support.google.com/googleplay/answer/2812853?hl=en"], ["US FTC", "https://consumer.ftc.gov/articles/securing-your-internet-connected-devices-home"], ["GOV.UK", "https://www.gov.uk/report-suspicious-emails-websites-phishing"], ["GitHub Docs", "https://docs.github.com/en/code-security/getting-started/adding-a-security-policy-to-your-repository"], ["US FTC", "https://consumer.ftc.gov/articles/how-recognize-and-report-spam-text-messages"], ["CISA", "https://www.cisa.gov/stopransomware/ransomware-guide"], ["Google Photos Help", "https://support.google.com/photos/answer/10694388?hl=en"], ["Google Play Help", "https://support.google.com/googleplay/answer/1626831?hl=en"], ["Gmail Help", "https://support.google.com/mail/answer/8395?hl=en"], ["Google Account Help", "https://support.google.com/accounts/answer/185833?hl=en"], ["Microsoft Support", "https://support.microsoft.com/en-us/office/collab-files/restore-a-previous-version-of-a-file-without-unwanted-changes"], ["Bitwarden Help", "https://bitwarden.com/help/managing-items/"], ["GitHub Docs", "https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-teams-and-people-with-access-to-your-repository"], ["Google Photos Help", "https://support.google.com/photos/answer/7378858?hl=en"], ["Google Play Help", "https://support.google.com/googleplay/answer/7018481?hl=en"]];
const DECK = [
["Account recovery", "Check your recovery address", "Open your email account’s recovery settings. Check that the recovery inbox is one you control and can open if your main account is locked.", 0],
["Sharing", "Review one shared folder", "In Google Drive, open a folder’s sharing settings. If everyone who needs it has named access, switch general access to Restricted and save.", 1],
["Device lock", "Test your automatic screen lock", "Set a short idle timeout and require a password when the screen wakes. Let your computer go idle, then check that it asks you to unlock it.", 2],
["Backups", "Restore one ordinary file", "Use your backup tool to restore a test file to a different folder. Open the restored copy and check the contents while the original stays in place.", 3],
["App permissions", "Check microphone access", "Open your device’s list of apps with microphone permission. Switch off access for one that has no recording feature you use.", 4],
["Updates", "Finish a browser update", "In desktop Chrome, open About Google Chrome. If an update is waiting, relaunch the browser and reopen that page to confirm it finished.", 5],
["Sign-in", "Review signed-in devices", "Open your account’s device list. If a phone you retired still has sessions, sign out each of those sessions from your current device.", 6],
["Messages", "Save a number you can verify", "Find your bank’s contact number on your card or statement. Save it for checking unexpected messages that ask you to call or make a payment.", 7],
["Photo privacy", "Check a photo before sharing", "On iPhone, open a photo’s info to see whether it includes a location. In the sharing options, turn Location off to send a copy without the coordinates.", 8],
["Household devices", "Check your router’s support status", "Find your router’s model and hardware revision. Look them up on the maker’s support site to see whether that version still gets firmware updates.", 9],
["Lock screen", "Hide private notification previews", "Set notification previews to appear only after you unlock your phone. Send a harmless test message and check what appears while it is locked.", 10],
["Account security", "Find your spare sign-in codes", "If you use Google’s two-step verification, find your backup codes. Keep a copy somewhere secure that you can reach if you lose your phone.", 11],
["Browsers", "Review installed extensions", "Open your browser’s extension list. Remove an extension you no longer use, then check which sites a remaining extension can read or change.", 12],
["Borrowed devices", "Close a guest session", "On a trusted borrowed computer, use Chrome’s Guest mode. Close all Guest windows when finished to clear that session’s local cookies and history.", 13],
["Recovery plans", "Find your account recovery route", "Find the account recovery page through your provider’s help centre. Save its address somewhere you could reach if locked out of the account.", 14],
["File sharing", "Inspect the copy you plan to send", "In desktop Word for Windows, run Document Inspector on a copy. Review comments and tracked changes, remove what is private, then inspect the copy again.", 15],
["Asset lists", "Give a shared laptop an owner", "Pick one office laptop in the equipment list. Record who is responsible for it and check that the serial number or device identifier matches.", 16],
["Website privileges", "Reset an old site’s permissions", "Open the site settings for a website you no longer use. Reset its permissions so it must ask again if you return.", 17],
["Sharing roles", "Give a reader the viewer role", "Check a specific person’s role on a Google Drive document. If they only need to read it, change Editor to Viewer and save.", 18],
["Password vaults", "Generate a passphrase for a password you must type", "Switch your password manager’s generator to passphrase mode. Use randomly selected words for the new login and save the exact result.", 19],
["Git privacy", "Choose an email for public commits", "If you publish on GitHub, set Git to use your GitHub noreply address. Inspect the author email on your next local commit before pushing.", 20],
["Online purchases", "File the promised delivery date", "For a purchase you are waiting on, save the order confirmation and promised delivery date together. Keep the seller’s contact details with them.", 21],
["Router login", "Change the factory administrator password", "Use the router maker’s instructions to set a unique admin password. Save it and test a fresh login before putting the router away.", 22],
["Linked messengers", "Unlink an old Signal desktop", "Open Signal’s linked devices on your phone. Remove an old laptop and check that only devices you still control remain listed.", 23],
["Passkeys", "Register a passkey on a personal device", "Add a passkey to your Google Account on a device only you unlock. Check that it appears in your account’s passkey list.", 24],
["Phone theft", "Review Stolen Device Protection", "On a supported iPhone, check Stolen Device Protection in passcode settings. Review when its extra security delay applies.", 25],
["Activity history", "Choose an auto-delete period for searches", "Open Google’s activity controls. Review Web & App Activity and select an auto-delete period if you want older stored activity cleared routinely.", 26],
["Wrong recipient", "Give yourself time to undo a send", "In desktop Gmail, set the cancellation period to 30 seconds. Send yourself a test note and use Undo before the timer expires.", 27],
["Family spending", "Review a child account’s monthly spending limit", "Open PlayStation Family Management and select the child’s account. Set the monthly limit you agreed and check that the new value was saved.", 28],
["Software inventory", "Flag unsupported software in the inventory", "Pick one business-critical application and check its supported versions with the publisher. Record an owner for upgrading an unsupported installation.", 29],
["Browser notifications", "Silence a noisy website", "In Chrome’s notification permissions, find a site sending unwanted alerts. Block it and confirm it moved to the blocked list.", 30],
["File ownership", "Limit who can reshare a document", "On a Drive file you own, review the setting that lets editors change permissions and share. Turn it off if you want to manage invitations yourself.", 31],
["Admin access", "Separate routine work from administration", "On a managed computer, check which account you use for email and documents. Ask IT for a standard account if it currently has administrator rights.", 32],
["Vault lock", "Test the vault’s idle timer", "Set a short vault timeout on a computer other people can reach. Leave it idle, then return and confirm it asks you to unlock.", 33],
["Developer accounts", "Check a GitHub session’s location", "Inspect the details of an active GitHub session. If you cannot match it to a device and time you recognise, revoke it and review account security.", 34],
["Returns", "Read the seller’s actual return policy", "Before buying from an unfamiliar shop, find the return deadline, postage costs and any restocking fee. Keep a copy of the terms.", 21],
["Wi-Fi", "Check the network’s encryption mode", "Read the security mode in the router’s wireless settings. Prefer WPA3 Personal when supported, or WPA2 Personal for compatible older devices.", 22],
["Number privacy", "Choose who sees your Signal number", "Review Who can see my number in Signal’s privacy settings. People who already saved your number can still see it.", 35],
["Browser exceptions", "Remove a stale pop-up exception", "Open Chrome’s pop-up settings and inspect sites allowed to redirect or open windows. Remove an exception you no longer need.", 36],
["Service accounts", "Name an owner for an automated login", "For one account used by a scheduled job, document its purpose, owner and review date. Confirm the owner knows which service depends on it.", 37],
["Shared devices", "Remove a passkey from a shared computer", "Check where your Google passkeys were created. If a shared computer has one, follow Google’s removal steps before lending it again.", 24],
["Digital estate", "Give your Legacy Contact the access key", "If you appointed an Apple Legacy Contact, check that they can find the access key. Agree on a secure place to keep it.", 38],
["Shared searches", "Remove a private query from My Activity", "Find the item in Google My Activity and delete it from your account. Check browser history separately if you also used a shared browser.", 26],
["Reader permissions", "Review copying permissions", "On a sensitive Drive file, check the download, print and copy settings for viewers. Restrict them if appropriate; a reader can still take a photo.", 31],
["Inbox privacy", "Inspect automatic forwarding", "In Gmail’s forwarding settings, read the destination address. Turn off a forwarding route you no longer intend to use and save the change.", 39],
["Family gaming", "Review game communication together", "With your child, review PlayStation’s communication and user-generated content setting. Choose the level that fits the people they play with.", 28],
["Offboarding", "Check a former worker’s cloud access", "Take a completed departure checklist and verify that the person’s business accounts were disabled at the expected time. Flag gaps to the owner.", 40],
["Downloads", "Choose where each download lands", "Enable Chrome’s option to ask where to save files. Download a harmless document and confirm you choose its destination.", 41],
["Vault access", "Check what happens at vault timeout", "Inspect whether Bitwarden locks or logs out at timeout. Make sure you can supply the credentials needed for the action you choose.", 33],
["Repository apps", "Narrow a GitHub App’s repository access", "Open the installed app’s configuration. If it only needs one project, select that repository and check the saved access list.", 42],
["Seller checks", "Check a seller outside its own storefront", "Search the business name with “complaint” and read reviews on independent sites. Compare the experiences before deciding where to buy.", 21],
["Retention", "Give one data category a deletion date", "Choose a category such as old enquiries. Check your approved retention rule and record when the owner should dispose of expired records.", 43],
["Guest Wi-Fi", "Give visitors a separate network", "Enable a password-protected guest Wi-Fi network if your router offers it. Join it with a spare device before giving guests the details.", 22],
["Discoverability", "Decide who can find you by phone number", "Read Signal’s number-discovery setting. If you restrict it, make sure intended contacts have another way to reach you, such as your exact username.", 35],
["File handover", "Transfer a document before leaving a project", "Start an ownership transfer for an eligible Google Drive file. Confirm the intended owner accepts before you give up your own access.", 44],
["Recovery phone", "Check the last digits on file", "Look at your account’s recovery phone. Replace an old work or prepaid number with one you control and can receive messages on.", 0],
["Lost devices", "Bookmark the official Find Devices page", "On a trusted second device, find Apple’s iCloud Find Devices page. Check you know which Apple Account holds your phone before you need it.", 45],
["Channel privacy", "Block links in public channel comments", "If links in viewer comments need review, inspect your YouTube channel’s moderation controls. Use its links setting and check the held comments queue.", 46],
["Shared computers", "Clear data for just one site", "In Chrome, find one website’s stored data and remove it after you finish using the site. Revisit it to check whether local sign-in has cleared.", 47],
["Logging", "Check the clock on a logged device", "Compare an office device’s recorded time with its approved time source. Resolve a mismatch so responders can line up events across systems.", 48],
["Inbox delegates", "Retire a former delegate", "Review who can read and send email on your behalf in Gmail. Remove a former assistant or collaborator who no longer needs access.", 49],
["Version history", "Keep a key uploaded file version", "For an uploaded file in Drive, find its known-good version under Manage versions. Mark it Keep forever so routine version cleanup skips it.", 50],
["Vault export", "Choose a portable encrypted backup", "When exporting Bitwarden for recovery, read its encrypted export options. Pick password-protected portability if you need to import into another account.", 51],
["Unused integrations", "Pause a GitHub App during a review", "If an installed GitHub App needs investigation, suspend its access. Confirm its status while you review whether to keep or uninstall it.", 42],
["Payment choices", "Check how the seller wants payment", "Read the checkout options before entering personal data. Walk away if a stranger insists on gift cards, cryptocurrency or a wire transfer.", 21],
["Game permissions", "Review a game exception on its own", "Before approving a PlayStation game request, review the specific game and the existing age restriction. Grant only the exception you intend.", 28],
["Recovery testing", "Record the outcome of a restore exercise", "After a trial restore, record which data returned, the time taken and any failure. Give one person responsibility for the next test.", 52],
["Browsing protection", "Check Safe Browsing is enabled", "Open Chrome’s security settings and check the selected Safe Browsing level. Read the data-sharing description before choosing a level.", 53],
["Router access", "Disable remote administration you do not use", "Check whether your router allows administration from the internet. If you only manage it at home, switch remote management off and save.", 22],
["Contact details", "Share a Signal username with a new contact", "Set number visibility to Nobody if you want it hidden from new contacts. Share your exact Signal username or its QR code to start the chat.", 35],
["Connected accounts", "End an old app’s access", "Open Google’s third-party connections. Select a service you stopped using, read what it can access and remove that connection.", 54],
["iCloud backups", "Check the last completed iCloud backup", "Open iCloud Backup and read the latest successful backup time. If it is older than expected, connect to Wi-Fi and start Back Up Now.", 55],
["Access expiry", "End temporary access on a named date", "If your work or school Drive account supports access expiry, add a date for a temporary collaborator. Reopen sharing to verify the expiry.", 18],
["Email attachments", "Review your organisation’s attachment rules", "Ask the mail administrator which attachment types are blocked. Check whether the current policy covers file types the business never needs by email.", 56],
["Accidental deletion", "Recover an item from Drive’s bin", "Find an accidentally removed test file in Google Drive’s bin and select Restore. Locate the restored file before relying on that recovery route.", 57],
["Saved sign-ins", "Remove a password left on a shared profile", "Save your login in your own vault. If others could have seen it, change it at the service. Remove the obsolete entry from the shared profile.", 58],
["Backup secrets", "Store the export password separately", "For a password-protected vault export, keep its password somewhere you can access without opening that vault. Verify you can find both independently.", 51],
["Developer credentials", "Set an expiry on a project token", "When creating a fine-grained GitHub token, choose an expiry matching the task. Record its purpose so you can retire it when the job ends.", 59],
["Prize messages", "Check the condition on a surprise prize", "Read what the message asks you to do to collect. If it demands a fee or your payment details, stop and report the message through your usual channel.", 60],
["Removable drives", "Confirm portable storage encryption", "Check an approved portable drive used for sensitive work data. Verify its encryption status before anyone takes it outside the office.", 61],
["Wi-Fi setup", "Turn off unused WPS pairing", "Find Wi-Fi Protected Setup in your router settings. After your devices are connected, switch WPS off if you do not use its pairing feature.", 22],
["Contact checks", "Verify a Signal conversation in person", "Open the safety number for a contact you are with. Scan the code together or compare the digits before marking it verified.", 62],
["Inbox rules", "Check a filter that skips the inbox", "Open Gmail’s filters and look for rules that archive or delete messages. Review the matching terms before editing an obsolete rule.", 63],
["Player profiles", "Check who can see your real name in games", "Review the personal information section of your PlayStation privacy settings. Limit which players can see your real name and profile photo.", 64],
["Saved addresses", "Remove an obsolete autofill address", "Review addresses saved in Chrome. Delete an old residence or office so the browser stops offering it on forms.", 65],
["Calendar privacy", "Share availability without event titles", "In Google Calendar, give someone who only schedules meetings free/busy access. Check their entry shows that permission level.", 66],
["Training", "Give a new starter the reporting route", "Ask a new colleague to find your security incident contact unaided. If they cannot, add the route to the first-day checklist.", 67],
["Old services", "Check what an app kept", "After disconnecting an app from Google, check the app’s own account for stored information. Use its deletion options for data you want removed.", 54],
["Nearby sharing", "Select what NameDrop shares", "When exchanging iPhone contact cards, open the field selector. Include only the details you intend to share with that person.", 68],
["Forwarding requests", "Check a request before confirming mail forwarding", "If Gmail asks you to confirm forwarding to your address, verify who set it up. Ignore a request you did not expect and did not agree to receive.", 39],
["Second factor", "Locate the vault’s two-step recovery code", "Find Bitwarden’s own two-step login recovery code. Keep a secured copy outside the vault in case the missing second factor keeps you out.", 69],
["Token permissions", "Limit a new token to its intended job", "For a fine-grained GitHub token, select only the intended repositories and permissions. Read the summary before generating it.", 59],
["Payment recovery", "Find your payment provider’s fraud route", "Open the official app for the service you use to send money. Locate its fraud-reporting option now so you can act quickly if someone tricks you into sending money.", 70],
["Supplier access", "Review a vendor at the end of a contract", "List the systems and data a departing provider could reach. Check off account removal, data return and disposal against the agreement.", 71],
["Extension access", "Limit an extension to the site it needs", "On an extension’s details page in Chrome, review site access. If its job is limited to one site, choose that site when the extension supports it.", 12],
["Public calendars", "Check whether a calendar is public", "Review access permissions on a personal Google calendar. Clear public sharing if the calendar should be visible only to invited people.", 66],
["Network boundary", "Check the router’s built-in firewall", "Open the router’s security settings and confirm its firewall is enabled. Save any change, then sign out of the administrator interface.", 22],
["Message timers", "Set a retention timer for a chat", "Agree a disappearing-message timer in Signal and check the timer notice. A recipient can still save content outside the chat.", 72],
["Network maps", "Update one missing network connection", "Ask the network owner to compare the current diagram with a recent system change. Add the missing link and date the revised diagram.", 73],
["Email fraud", "Report an impersonation email", "In Gmail, open the suspicious message’s menu and choose Report phishing. Check the supposed sender through a contact route you already trust.", 74],
["Friend requests", "Check who can send a friend request", "Review the friend-request permissions on your PlayStation account. Set the audience you want and check the saved choice.", 64],
["Location permission", "Use approximate location for a local service", "On supported Android phones, open location permissions for an app that only needs your area. Turn off precise location and try the feature.", 75],
["Sign-in prompts", "Practise declining an unexpected prompt", "Read the details on Google sign-in prompts. If a request appears when you are not signing in, tap No and review your account’s security activity.", 76],
["Personal access", "Review one person’s shared access", "When safe to do so, use iPhone Safety Check’s Manage Sharing & Access to review one person. Consider how any sharing change might be noticed.", 77],
["Login security", "Find a saved login that still uses HTTP", "If your Bitwarden plan provides the unsecured-websites report, review a listed URI. Check whether the service offers HTTPS before updating the entry.", 78],
["Trusted access", "Check your emergency contact accepted", "If you use Bitwarden emergency access, review the invitation status. Complete the confirmation step after your chosen contact accepts.", 79],
["Developer credentials", "Retire a replaced laptop’s SSH key", "Compare your own GitHub SSH-key list with the machines you still use. Remove the old key after verifying repository access from its replacement.", 80],
["Support scams", "Save a real support contact", "Find technical support through your device maker’s own site. Save that address so an unexpected pop-up cannot choose a phone number for you.", 81],
["Software permissions", "Review an app’s administrative role", "Pick one business application with a privileged user role. Compare its members with the approved role description and resolve one mismatch.", 82],
["Sensitive appointments", "Check an event’s visibility", "Review a personal appointment on a shared Google calendar. Set it to Private where appropriate and check who can still edit the calendar.", 83],
["Unused apps", "Check idle apps lose permissions", "Inspect an infrequently used Android app’s settings for pausing activity when unused. Enable the option if it should lose permissions while idle.", 84],
["Network name", "Check what your Wi-Fi name reveals", "Read your network name as it appears to neighbours. If it identifies your household or address, plan a neutral name and reconnect your own devices.", 22],
["Registration lock", "Check your Signal registration lock", "Review registration lock in Signal’s account settings. If enabled, make sure you can recall your Signal PIN before changing phones.", 85],
["Sensitive data", "Mark a folder’s data classification", "Pick a shared team folder with customer records. Check its classification against your handling rules and confirm its owner agrees.", 86],
["Calendar spam", "Choose which invitations appear", "In Google Calendar, review how invitations are added. Choose known senders or add events only when you respond, according to your needs.", 87],
["External storage", "Check removable-drive AutoPlay", "On a managed workstation, check with IT that AutoRun and AutoPlay are disabled for removable drives. Confirm the setting on one approved device.", 88],
["Trusted access", "Choose what a trusted contact could do", "Review each Bitwarden emergency contact’s access type and waiting period. Check that View or Takeover matches the role you agreed.", 79],
["Audit trails", "Look up your last GitHub security change", "Open your personal GitHub security log after making a routine change. Find the entry and note the time and action you expect to see.", 89],
["Invoices", "Verify a change in payment instructions", "Before paying an invoice with changed bank details, call your existing supplier contact using a number already on file. Record who confirmed the change.", 90],
["Spare codes", "Replace an exposed code sheet", "If your Google backup codes were copied or lost, generate a fresh set. Store the new set securely and retire any copies of the old list.", 11],
["Windows folders", "Check your protected folders", "In Windows Security, review Controlled folder access and its protected folders. If enabled, confirm the folders holding your important files are included.", 91],
["Protection history", "Revisit an allowed threat", "Open Allowed threats in Windows Security. Review any exception with the device owner and remove permission for an item that should stay blocked.", 92],
["Camera permission", "Make a camera app ask again", "For an Android app you seldom use, choose Ask every time for camera access if available. Open its camera feature and look for the prompt.", 84],
["Persistent senders", "Block a repeat unwanted sender", "In Gmail, block a sender whose mail you no longer want. Future messages from that address go to Spam; check the blocked list if you change your mind.", 93],
["Public comments", "Review comments before they go live", "If you publish YouTube videos, inspect the comment moderation setting on one upload. Choose what to hold for review and check the review queue.", 46],
["Supplier inventory", "Add an owner to a supplier record", "Pick a cloud service your team pays for. Record its internal contact and the type of business data it handles in the supplier inventory.", 94],
["Router updates", "Find who delivers firmware updates", "For a router supplied by your internet provider, ask how updates are installed. Record whether the provider updates it or you need to act.", 22],
["Photo messages", "Choose view-once for a temporary image", "Before sending an image in Signal, select view-once when appropriate. The recipient can still keep a copy using another device.", 95],
["Video visibility", "Check who can open a personal video", "Review a family video in YouTube Studio. If access should be limited to named people, choose Private and inspect the sharing list.", 96],
["Sensor history", "Trace a recent sensor access", "Open Android’s privacy dashboard and choose a permission. Check which app used it at a time you remember, then review that app’s access.", 97],
["Logs", "Check retention on a critical audit log", "Ask the service owner how far back a key audit log goes. Compare the earliest available event with the organisation’s retention requirement.", 98],
["Team vaults", "Check access on a shared collection", "Open a Bitwarden organisation collection holding shared credentials. Review its assigned groups and confirm each still needs the collection.", 99],
["Project integrity", "Require a review for the release branch", "In a repository you administer, protect the release branch with a review requirement. Check the rule actually matches its branch name.", 100],
["Money requests", "Create a pause for urgent family transfers", "Agree on a second person to consult if a caller asks for a secret emergency payment. Keep their number handy alongside your family contacts.", 101],
["Digital handover", "Choose an inactivity contact", "In Google’s Inactive Account Manager, select a trusted contact and review exactly which data they would receive after the waiting period.", 102],
["Windows security", "Read the last scan result", "Open Virus & threat protection in Windows Security. Review recent findings and the last scan time; run a quick scan if appropriate.", 92],
["Missing phones", "Keep a lost iPhone on your account", "If a missing iPhone must be erased remotely, read Apple’s Find My instructions first. Keeping it in Find My preserves Activation Lock.", 45],
["Recovery priorities", "Name the system you would restore first", "Review recovery plans with the team. Identify the most important service and confirm that the current recovery plan reflects that priority.", 103],
["Playlists", "Inspect the visibility of a saved playlist", "Open a YouTube playlist you own. If its contents reveal private interests, change its visibility to Private and confirm the label.", 104],
["Lost phones", "Find your spare phone on a map", "From a trusted device, open Google Find Hub and select a phone you own. Confirm the displayed device name before testing Play sound.", 105],
["Mail expiry", "Put an end date on a message", "For a time-limited Gmail message, choose confidential mode and set an expiry. The recipient can still photograph or copy what they see.", 106],
["Public reviews", "Inspect photos on your Maps profile", "Look through your contributed photos on Google Maps. Remove a public image that shows an address, face or document you did not mean to share.", 107],
["Smart speakers", "Mute a speaker for a private conversation", "Find your speaker’s microphone-off control. Use it before a private call and check the device’s mute indicator.", 108],
["Unwanted contact", "Check Signal’s blocked list", "If an unwanted contact keeps messaging, block them in Signal. Review the blocked list to confirm you selected the intended person.", 109],
["Incident practice", "Rehearse the first ten minutes of an outage", "Give the team a fictional service outage. Ask who would coordinate the response, how people would communicate and where they would record decisions.", 110],
["Autofill matching", "Narrow a login’s autofill match", "If similar subdomains use separate accounts, inspect the vault entry’s URI matching rule. Use a host match where the exact hostname matters.", 111],
["Release checks", "Require the build check before merging", "For a protected branch, choose the status check that represents a successful build. Verify its exact name against a recent pull request.", 100],
["Donations", "Match a charity appeal to its register entry", "For an England or Wales appeal, search the Charity Commission register by name or number. Match the registered contact details before donating.", 112],
["Lost phones", "Prepare a return message", "Locate the lost-device option in Find Hub. Decide on an alternate contact number you could display on a missing phone’s lock screen.", 105],
["Viewing history", "Remove an unwanted watch-history entry", "Find a particular video in your YouTube history and remove it. Check that it disappears from the history shown for your account.", 113],
["After-action reviews", "Close an outstanding incident lesson", "Open the action list from a past incident. Check one agreed improvement, assign an owner if needed and record evidence when it is complete.", 114],
["Digital handover", "Check when your plan takes effect", "Review the waiting period in Inactive Account Manager. Check that the email and phone used to warn you before the plan triggers are current.", 102],
["Windows security", "Review antivirus exclusions", "Check the exclusions in Windows Security. Ask the device administrator about any unfamiliar exception before changing it.", 92],
["Third-party tools", "Revoke an unused GitHub OAuth authorisation", "Read the permissions for an old authorised OAuth app. If your projects no longer use it, revoke its authorisation and verify it disappears.", 115],
["Voice recordings", "Review a saved voice interaction", "Open the assistant’s recording history. Listen to an entry you recognise and use the available deletion control for one you do not want retained.", 108],
["Family calls", "Agree how to check an emergency call", "Agree with a relative that you will call their known number if an urgent voice message asks for money. Practise the callback once.", 101],
["Android backups", "Check the account holding your backup", "Open Android’s backup settings. Verify the Google Account shown is one you can access if your current phone stops working.", 116],
["Physical security", "Check a paper record’s storage", "Find a customer file that still exists on paper. Check it returns to a locked cabinet when unattended and that only assigned staff have keys.", 117],
["Sent mail", "Withdraw access to a sent message", "Open a sent Gmail confidential-mode message and use Remove access if sharing should end early. Check that the option changes to Renew access.", 106],
["Live location", "End a location share after a trip", "Open Location sharing in Google Maps. Select the person who no longer needs your live location and tap Stop.", 118],
["Private transfers", "Limit a temporary secret link’s lifetime", "When creating a Bitwarden Send, set an expiry suitable for the recipient’s task. Check the expiry shown before sharing the link.", 119],
["Code ownership", "Check who reviews a sensitive configuration", "Open the repository’s CODEOWNERS file. For a test change to a covered path, verify the expected reviewer is requested.", 120],
["Tax accounts", "Know where HMRC records suspicious activity", "Sign in through GOV.UK and locate your HMRC account’s security console. Use the official reporting route if an unfamiliar change appears.", 121],
["Travel history", "Check your Maps Timeline retention", "Open Timeline’s settings on your phone. Review whether visited places are saved and choose the auto-delete period that suits you.", 122],
["Document disposal", "Find the secure disposal bin", "Walk the route from printer to confidential waste. Make sure staff know where documents with personal information go for secure destruction.", 117],
["Phone migration", "Check which data your backup covers", "Read the backup details on Android. Identify an important app whose data needs its own backup or export before moving phones.", 116],
["Account activity", "Read a recent security event", "Use your Google Account’s recent security activity to inspect one event. If you did not make the change, follow the account’s recovery steps.", 123],
["Security updates", "Check the malware definitions", "In Windows Security, look up the latest protection update and check for updates. Verify the security intelligence information afterwards.", 92],
["Account recovery", "Test access to your alternate GitHub factor", "With your main GitHub session still open, sign in on a trusted second browser with your registered backup factor. Confirm it reaches your account.", 124],
["Photo albums", "Close a shared album link", "After a family event, review an album’s sharing options. Turn off link sharing if the link should no longer allow people to join.", 125],
["Voice purchases", "Require approval for voice orders", "Review purchasing in your voice assistant’s settings. Disable voice ordering or require the available confirmation if others can reach the speaker.", 108],
["QR payments", "Check a public QR code’s destination", "Before using a payment QR code, preview its destination. If the sticker looks replaced or the address is unexpected, use the official app instead.", 126],
["Data collection", "Remove an unnecessary field from a form", "Review a customer form with its owner. If the business has no need to collect a sensitive detail, remove that field and test the revised form.", 117],
["Private transfers", "Check who can open your Send", "Review the recipient access options when creating a sensitive Bitwarden Send. Choose an available restriction that fits the intended recipient.", 119],
["Dependency alerts", "Find the manifest behind an alert", "Read a Dependabot alert in a repository you maintain. Identify the affected dependency and manifest, then assign the update to the right owner.", 127],
["US credit records", "Check your credit freeze at all three bureaus", "If you use a US credit freeze, verify its status separately with Equifax, Experian and TransUnion. Keep each bureau’s contact route for later.", 128],
["System updates", "Check your Android security patch date", "Look up Android version information in Settings and note the security update date. Check for an update through the phone’s system updater.", 129],
["Data flow", "Follow one customer record", "Trace one record from intake to storage and disposal. Note each team and vendor receiving it so overlooked copies can be protected.", 117],
["Remote images", "Choose when email loads remote pictures", "In Gmail, set images to ask before displaying external images. Open an image-heavy message and check that loading them is now your choice.", 130],
["Location clues", "Review location settings on a shared photo album", "Check the album’s location-sharing option in Google Photos. Look for visible landmarks too: a street sign can reveal a place without coordinates.", 131],
["Album contributors", "Close contributions to a finished album", "In Google Photos, switch off Collaborate on a finished shared album. Check the options to see who can still view what was uploaded.", 125],
["Password changes", "Fix a reused password at its source", "Choose two accounts that share a password. Change one at the service itself to a unique generated password, then update its vault entry.", 132],
["Drive recovery", "Find the matching BitLocker key ID", "Locate your recovery-key record from a separate trusted device. Use its key ID to distinguish your laptop’s record from keys for older machines.", 133],
["Family game time", "Check a console’s time zone before setting playtime", "In PlayStation Family Management, review the child account’s time zone before setting a play schedule. Check the times with your child.", 28],
["Breach response", "Find who can advise on a breach notice", "Check the response plan for the person responsible for legal and notification decisions. Confirm their current contact details with the team.", 134],
["App checks", "Run a Play Protect check", "Open Play Protect in Google Play and start a scan. Read any findings there before acting on an unrelated pop-up warning.", 135],
["Connected appliances", "Disable a smart feature you never use", "Choose a connected device and inspect its optional features. Turn off an unused remote-access or recording feature and check the saved setting.", 136],
["UK reporting", "Save the UK scam-text reporting number", "Save 7726 as your UK mobile provider’s spam-reporting route. Forward a suspicious text there without opening its link.", 137],
["Vault audit", "Check for an exposed saved password", "If your Bitwarden plan includes the exposed-passwords report, open it. Change one affected password at the service and update the vault entry.", 78],
["Reporting routes", "Publish a private reporting route", "Add a SECURITY.md file to a project you maintain. State how to report a security concern privately and which versions are supported.", 138],
["Unwanted messages", "Check a delivery notice outside the text", "Open the carrier’s official app or type its address yourself. Look up an order you actually expect before entering payment or delivery details.", 139],
["Continuity", "Keep an offline copy of response contacts", "Save a protected offline copy of your incident contacts. Check that a responder could reach it if company email were unavailable.", 140],
["Private pictures", "Check Locked Folder backup behaviour", "Before moving important photos into Locked Folder, check its backup setting. Decide how you would recover them if you lost the device.", 141],
["Shared devices", "Check purchase verification on a family tablet", "Open Google Play’s purchase verification settings on the tablet. Choose when approval is required and check which account the choice applies to.", 142],
["Backups", "Separate a recovery copy from live accounts", "Ask the backup owner to show how an offline or isolated backup is protected if a normal work account is compromised.", 140],
["Public contact details", "Trim a signature used outside work", "Read your outgoing email signature as a stranger would. Remove a personal number or location you no longer intend to share, then draft a test email.", 143],
["Public links", "Review an unlisted video’s audience", "Before sending a family video link, check its visibility in YouTube Studio. If it is Unlisted, anyone who gets the link can pass it on.", 96],
["Older apps", "Retire an unused app password", "If an older mail client used a Google app password, review the list after replacing the client. Revoke the password that belonged to the retired app.", 144],
["Office documents", "Preview an older document version", "Open version history on a test Office file stored in OneDrive. Inspect an older version so you know how to identify the right one before restoring.", 145],
["Windows scanning", "Check a file with a custom scan", "Use Windows Security’s scan options to select a folder for a custom scan. Read the result in the app before opening unfamiliar files.", 92],
["New hardware", "Change a new device’s default credentials", "Use the setup guide for a new connected appliance to create a unique login. Store it in your manager before connecting the device for everyday use.", 136],
["UK reporting", "Find the official phishing email address", "In the UK, forward suspicious emails to report@phishing.gov.uk. Use the address published on GOV.UK instead of replying to the sender.", 137],
["Vault cleanup", "Recover an accidentally deleted login", "Look in your Bitwarden trash for a recently deleted item you still need. Restore it and verify it reappears in the correct vault.", 146],
["Project handover", "Review outside repository collaborators", "On a GitHub repository you administer, compare its access list with the current project roster. Remove a departed collaborator after checking ownership.", 147],
["Gift card fraud", "Keep a gift card receipt for a fraud report", "If someone tricked you into paying with a gift card, keep the card and receipt. Contact the issuer directly to report the payment promptly.", 70],
["Partner sharing", "Review the scope of partner sharing", "Check which Google Photos pictures go to your partner and the starting date. Narrow the shared selection if it includes unintended photos.", 148],
["Subscriptions", "Find a subscription you stopped using", "Review Google Play subscriptions. For an unwanted plan, cancel through its listed controls and check the access end date.", 149],
["Recovery media", "Locate a clean recovery image", "Find the approved clean image or installation media for one critical computer. Check it matches the hardware and can be accessed during an outage.", 140]
];
const LEARNING = false;
const ACTION = true;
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
