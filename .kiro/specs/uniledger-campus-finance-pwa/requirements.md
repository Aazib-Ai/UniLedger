# Requirements Document

## Introduction

UniLedger is a mobile-first Progressive Web App (PWA) designed for campus finance management. The application enables students to manage shared expenses through two distinct modes: a decentralized "Ledger" mode for roommates/friends and a hierarchical "Campaigns" mode for class/society collections. The app features a friendly, approachable design aesthetic with heavy rounding, soft colors, and modern mobile UX patterns optimized for 375px-430px viewport widths.

## Glossary

- **UniLedger**: The campus finance PWA application
- **PWA**: Progressive Web App - a web application with native app-like capabilities
- **Ledger Mode**: Decentralized expense tracking where any group member can add shared expenses
- **Campaign Mode**: Hierarchical collection system where only admins create fixed-amount collections
- **Group**: A collection of users who share expenses or participate in campaigns together
- **Invite Code**: A unique alphanumeric code used to join existing groups
- **Net Balance**: The calculated amount a user owes or is owed within a group
- **Campaign Participant**: A user enrolled in a specific campaign collection
- **Proof Upload**: A screenshot or image uploaded by participants to verify payment
- **Cloudflare R2**: Object storage service used for storing screenshots and large files (free tier compatible)
- **Verification Queue**: Admin interface for reviewing and approving/rejecting payment proofs
- **Nudge**: A reminder notification sent to unpaid participants

## Requirements

### Requirement 1: PWA Setup and Mobile-First Architecture

**User Story:** As a mobile user, I want to install UniLedger as a PWA on my device, so that I can access it like a native app with offline capabilities.

#### Acceptance Criteria

1. WHEN a user visits UniLedger on a mobile browser THEN the System SHALL display an "Add to Home Screen" prompt for PWA installation
2. WHEN the PWA is installed THEN the System SHALL launch in standalone mode without browser chrome
3. WHILE the viewport width is between 375px and 430px THEN the System SHALL render the full-width mobile layout
4. WHILE the viewport width exceeds 430px THEN the System SHALL center the mobile container with a maximum width of 430px
5. WHEN the application loads THEN the System SHALL apply the Geist Sans font family with tight letter spacing for headers

### Requirement 2: User Authentication

**User Story:** As a new user, I want to create an account and sign in securely, so that I can access my personal finance data.

#### Acceptance Criteria

1. WHEN a user submits valid email and password credentials THEN the System SHALL create a new account via Supabase Auth
2. WHEN a user submits valid login credentials THEN the System SHALL authenticate the user and redirect to the dashboard
3. WHEN a user requests password reset THEN the System SHALL send a reset email to the registered address
4. WHEN authentication fails THEN the System SHALL display a friendly error message without exposing security details
5. WHEN a user signs out THEN the System SHALL clear the session and redirect to the login screen

### Requirement 3: Group Management

**User Story:** As a user, I want to create and join groups using invite codes, so that I can collaborate on shared finances with specific people.

#### Acceptance Criteria

1. WHEN a user creates a new group THEN the System SHALL generate a unique 6-character alphanumeric invite code
2. WHEN a user enters a valid invite code THEN the System SHALL add the user to the corresponding group
3. WHEN a user enters an invalid or expired invite code THEN the System SHALL display an error message indicating the code is invalid
4. WHEN a user joins a group THEN the System SHALL assign the "member" role by default
5. WHEN a group creator creates a group THEN the System SHALL assign the "admin" role to the creator

### Requirement 4: Unified Dashboard (Home)

**User Story:** As a user, I want to see a unified dashboard showing my financial overview, so that I can quickly understand my current obligations and recent activity.

#### Acceptance Criteria

1. WHEN the dashboard loads THEN the System SHALL display a personalized greeting with the user's first name and wave emoji
2. WHEN the dashboard loads THEN the System SHALL display a Net Worth Card showing total amount owed and total amount owed to the user
3. WHEN the dashboard loads THEN the System SHALL display active campaigns the user participates in
4. WHEN the dashboard loads THEN the System SHALL display recent ledger activity across all groups
5. WHEN a user taps a pill-shaped filter button THEN the System SHALL toggle between "Urgent Tasks" and "Recent Activity" views
6. WHEN urgent tasks exist THEN the System SHALL highlight actions like "Upload Proof" with visual prominence

### Requirement 5: Ledger Mode (Flat Expense Tracking)

**User Story:** As a group member, I want to add shared expenses and track who owes whom, so that we can fairly split costs among roommates or friends.

#### Acceptance Criteria

1. WHEN any group member adds an expense THEN the System SHALL record the expense with amount, description, payer, and split configuration
2. WHEN an expense is added with "Equal Split" THEN the System SHALL divide the amount equally among all selected participants
3. WHEN an expense is added with "Custom Split" THEN the System SHALL allow manual entry of each participant's share
4. WHEN expenses are recorded THEN the System SHALL calculate and display per-user net balances
5. WHEN a user has a negative balance THEN the System SHALL display the amount owed (e.g., "Ali owes 500")
6. WHEN a user has a positive balance THEN the System SHALL display the amount owed to them (e.g., "Sara is owed 200")
7. WHEN viewing the ledger THEN the System SHALL display expenses in reverse chronological order

### Requirement 6: Campaign Mode (Hierarchical Collections)

**User Story:** As a group admin, I want to create fixed-amount collection campaigns, so that I can organize class or society fundraising efficiently.

#### Acceptance Criteria

1. WHEN an admin creates a campaign THEN the System SHALL require a title, fixed collection amount, and optional deadline
2. WHEN a non-admin user attempts to create a campaign THEN the System SHALL prevent the action and display an authorization error
3. WHEN a campaign is created THEN the System SHALL initialize all participants with "Unpaid" status
4. WHEN viewing a campaign THEN the System SHALL display a progress chart showing collected amount versus target amount
5. WHEN viewing the participant list THEN the System SHALL display each participant with avatar and status pill (Unpaid/Pending/Verified)

### Requirement 7: Campaign Participant Management

**User Story:** As a campaign admin, I want to add participants via CSV import or invite link, so that I can efficiently onboard large groups.

#### Acceptance Criteria

1. WHEN an admin uploads a CSV file THEN the System SHALL parse and bulk-add participants with valid email addresses
2. WHEN a CSV contains invalid email formats THEN the System SHALL skip invalid entries and report the count of skipped rows
3. WHEN an admin generates an invite link THEN the System SHALL create a shareable URL that adds users to the campaign upon access
4. WHEN a user accesses a campaign invite link THEN the System SHALL add the user as a participant with "Unpaid" status
5. WHEN viewing participants THEN the System SHALL group and display participants by status: Unpaid, Pending Proof, Verified

### Requirement 8: Payment Proof Upload and Verification

**User Story:** As a campaign participant, I want to upload payment proof, so that the admin can verify my contribution.

#### Acceptance Criteria

1. WHEN a participant uploads a payment screenshot THEN the System SHALL store the image in Cloudflare R2 Storage
2. WHEN proof is uploaded THEN the System SHALL change the participant status from "Unpaid" to "Pending Proof"
3. WHEN an admin taps a "Pending" participant THEN the System SHALL open a modal displaying the uploaded screenshot
4. WHEN an admin taps "Accept" THEN the System SHALL change the participant status to "Verified" with a mint-colored pill
5. WHEN an admin taps "Reject" THEN the System SHALL require a mandatory rejection reason before changing status back to "Unpaid"
6. WHEN proof is rejected THEN the System SHALL notify the participant with the rejection reason

### Requirement 9: Admin Nudge and Export Features

**User Story:** As a campaign admin, I want to remind unpaid participants and export status reports, so that I can manage collections efficiently.

#### Acceptance Criteria

1. WHEN an admin taps "Remind all unpaid" THEN the System SHALL send reminder notifications to all participants with "Unpaid" status
2. WHEN a nudge is sent THEN the System SHALL start a 24-hour cooldown timer before allowing another nudge
3. WHILE the cooldown timer is active THEN the System SHALL display the remaining time and disable the nudge button
4. WHEN an admin taps "Export" THEN the System SHALL generate a CSV file with participant names, emails, and current status
5. WHEN the CSV is generated THEN the System SHALL trigger a file download on the user's device

### Requirement 10: Bottom Navigation Bar

**User Story:** As a mobile user, I want a floating bottom navigation bar, so that I can easily switch between main app sections.

#### Acceptance Criteria

1. WHEN the app is displayed THEN the System SHALL render a floating bottom navigation bar detached from the screen edge
2. WHEN the navigation bar renders THEN the System SHALL apply rounded-full styling with soft shadow
3. WHEN a user taps a navigation tab THEN the System SHALL navigate to the corresponding section (Home, Groups, Profile)
4. WHEN a tab is active THEN the System SHALL highlight the tab with the primary cyan accent color
5. WHEN navigating between tabs THEN the System SHALL preserve scroll position and state of the previous tab

### Requirement 11: Friendly Design System

**User Story:** As a user, I want a visually friendly and approachable interface, so that managing finances feels less stressful.

#### Acceptance Criteria

1. WHEN cards are rendered THEN the System SHALL apply rounded-2xl or rounded-3xl border radius
2. WHEN buttons and pills are rendered THEN the System SHALL apply rounded-full border radius
3. WHEN status indicators are displayed THEN the System SHALL use color-coded pills: Red for Unpaid, Amber with pulse for Pending, Mint for Verified
4. WHEN in light mode THEN the System SHALL use #f4f5f6 for backgrounds and #ffffff for card surfaces
5. WHEN in dark mode THEN the System SHALL use #000000 for backgrounds and #1c1c1e for card surfaces
6. WHEN displaying primary actions THEN the System SHALL use the primary cyan color #49cbeb

### Requirement 12: Data Persistence and Serialization

**User Story:** As a user, I want my data to persist reliably, so that I never lose my financial records.

#### Acceptance Criteria

1. WHEN data is stored THEN the System SHALL serialize objects to JSON format for Supabase PostgreSQL storage
2. WHEN data is retrieved THEN the System SHALL deserialize JSON responses into typed application objects
3. WHEN serializing user data THEN the System SHALL produce valid JSON that can be deserialized back to the original structure
4. WHEN network errors occur during data operations THEN the System SHALL queue operations for retry and notify the user
5. WHEN the app reconnects after offline usage THEN the System SHALL synchronize pending changes with the server
6. WHEN storing large files or images THEN the System SHALL upload to Cloudflare R2 and store only the reference URL in Supabase
