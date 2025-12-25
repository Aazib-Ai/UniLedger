# Design Document

## Overview

UniLedger is a mobile-first Progressive Web App built with Next.js 14+ (App Router), Tailwind CSS, and Supabase. The application provides campus finance management through two distinct modes: Ledger (decentralized expense splitting) and Campaigns (hierarchical collections). 

The design prioritizes a **friendly, approachable aesthetic** - making money management feel less stressful. Think wellness app meets finance: soft shapes, calming colors, generous whitespace, and playful micro-interactions. All UI decisions target iPhone/Android mobile sizes (375px-430px), with desktop simply displaying a centered mobile container.

### Key Design Principles

1. **Mobile-First**: All UI decisions target iPhone/Android mobile sizes (375px-430px)
2. **Friendly Aesthetic**: Heavy rounding (rounded-2xl/3xl for cards, rounded-full for buttons), soft shadows, approachable colors
3. **Free Tier Optimization**: Supabase for Auth/DB, Cloudflare R2 for file storage
4. **Offline-Ready**: PWA with service worker caching and offline queue

## Mobile-First Friendly Design System

### Design Philosophy

UniLedger embraces a "friendly finance" aesthetic - making money management feel approachable rather than stressful. The design draws inspiration from modern wellness and lifestyle apps with soft shapes, calming colors, and generous whitespace.

### Viewport Strategy

```
┌─────────────────────────────────────────────────────────────┐
│                    Desktop Browser                          │
│  ┌─────────────────────────────────────────────────────┐   │
│  │                  Gray Background                     │   │
│  │     ┌─────────────────────────────────┐             │   │
│  │     │                                 │             │   │
│  │     │      Mobile Container           │             │   │
│  │     │      max-width: 430px           │             │   │
│  │     │      centered                   │             │   │
│  │     │                                 │             │   │
│  │     │                                 │             │   │
│  │     └─────────────────────────────────┘             │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘

Mobile (375px-430px): Full-width, no centering
```

### Color Palette

```
Light Mode:
┌──────────────────────────────────────────────────────────┐
│  Background: #f4f5f6 (Soft Gray)                         │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Card Surface: #ffffff (Pure White)                │  │
│  │  ┌──────────────────────────────────────────────┐  │  │
│  │  │  Accent Card: #000000 (Deep Black)           │  │  │
│  │  │  (For high-contrast feature cards)           │  │  │
│  │  └──────────────────────────────────────────────┘  │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘

Dark Mode:
┌──────────────────────────────────────────────────────────┐
│  Background: #000000 (Pure Black)                        │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Card Surface: #1c1c1e (Dark Gray)                 │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘

Accent Colors:
  Primary Cyan:    #49cbeb  ████  (CTAs, active states)
  Friendly Mint:   #4ade80  ████  (Success, Verified)
  Soft Pink:       #f472b6  ████  (Highlights, Happy)
  Warning Amber:   #fbbf24  ████  (Pending, Attention)
  Error Red:       #ef4444  ████  (Unpaid, Errors)
```

### Typography Scale

```
Font Family: Geist Sans (with tight letter-spacing for headers)

Hierarchy:
  Hero Greeting:    32px / 700 / -0.02em   "Hello, Ali 👋"
  Card Title:       24px / 600 / -0.01em   "Net Balance"
  Section Header:   18px / 600 / normal    "Recent Activity"
  Body:             16px / 400 / normal    Regular text
  Caption:          14px / 400 / normal    Secondary info
  Pill Label:       12px / 500 / 0.02em    "VERIFIED"
```

### Border Radius System

```
┌─────────────────────────────────────────────────────────┐
│  Cards & Modals: rounded-3xl (24px)                     │
│  ┌─────────────────────────────────────────────────┐   │
│  │                                                  │   │
│  │     Soft, friendly corners                       │   │
│  │                                                  │   │
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│  Inputs & Secondary Cards: rounded-2xl (16px)           │
│  ┌───────────────────────────────────────────────┐     │
│  │  Slightly less rounded                         │     │
│  └───────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────┘

  Buttons & Pills: rounded-full (9999px)
  ┌──────────────────┐
  │   Pill Button    │  ← Fully rounded ends
  └──────────────────┘
```

### Shadow System

```css
/* Soft, diffused shadows for depth without harshness */
--shadow-card: 0 4px 20px rgba(0, 0, 0, 0.04);
--shadow-elevated: 0 8px 30px rgba(0, 0, 0, 0.08);
--shadow-nav: 0 -4px 20px rgba(0, 0, 0, 0.06);
```

### Key UI Patterns

#### Floating Bottom Navigation
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                    Page Content                         │
│                                                         │
│                                                         │
├─────────────────────────────────────────────────────────┤
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░  │
│       ┌─────────────────────────────────────┐          │
│       │  🏠    👥    👤                      │  ← Floating
│       │  Home  Groups Profile               │    rounded-full
│       └─────────────────────────────────────┘    with shadow
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### Status Pills with Animation
```
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   UNPAID     │  │  ⦿ PENDING   │  │  ✓ VERIFIED  │
│   #ef4444    │  │   #fbbf24    │  │   #4ade80    │
│              │  │   (pulsing)  │  │              │
└──────────────┘  └──────────────┘  └──────────────┘
     Red              Amber             Mint
```

#### Net Worth Card (Hero Component)
```
┌─────────────────────────────────────────────────────────┐
│  ████████████████████████████████████████████████████  │
│  ██                                                ██  │
│  ██   You're owed                                  ██  │
│  ██   ₨ 2,500                                      ██  │
│  ██   ───────────────────────────                  ██  │
│  ██   You owe                                      ██  │
│  ██   ₨ 800                                        ██  │
│  ██                                                ██  │
│  ████████████████████████████████████████████████████  │
└─────────────────────────────────────────────────────────┘
  Black card (#000) with white text for high contrast
  rounded-3xl, shadow-elevated
```

#### Filter Pills Row
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│   ┌────────────┐  ┌────────────┐  ┌────────────┐       │
│   │  Urgent    │  │  Recent    │  │  All       │       │
│   │  (active)  │  │            │  │            │       │
│   │  #49cbeb   │  │  #e5e7eb   │  │  #e5e7eb   │       │
│   └────────────┘  └────────────┘  └────────────┘       │
│                                                         │
└─────────────────────────────────────────────────────────┘
  Horizontally scrollable, rounded-full pills
  Active: cyan bg, white text
  Inactive: gray bg, dark text
```

#### Participant List Item
```
┌─────────────────────────────────────────────────────────┐
│  ┌────────────────────────────────────────────────────┐│
│  │  ┌────┐                                            ││
│  │  │ 👤 │  Ali Hassan              ┌──────────────┐ ││
│  │  │    │  ali@email.com           │   PENDING    │ ││
│  │  └────┘                          │   (pulse)    │ ││
│  │  Avatar                          └──────────────┘ ││
│  └────────────────────────────────────────────────────┘│
│                                                         │
│  ┌────────────────────────────────────────────────────┐│
│  │  ┌────┐                                            ││
│  │  │ 👤 │  Sara Ahmed              ┌──────────────┐ ││
│  │  │    │  sara@email.com          │  ✓ VERIFIED  │ ││
│  │  └────┘                          └──────────────┘ ││
│  └────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────┘
  White cards, rounded-2xl, soft shadow
  Large touch targets (min 48px height)
```

## Architecture

```mermaid
graph TB
    subgraph "Client (Next.js PWA)"
        UI[React Components]
        Store[Zustand Store]
        SW[Service Worker]
        Cache[IndexedDB Cache]
    end
    
    subgraph "Backend Services"
        Auth[Supabase Auth]
        DB[(Supabase PostgreSQL)]
        R2[Cloudflare R2]
    end
    
    UI --> Store
    Store --> Auth
    Store --> DB
    UI --> R2
    SW --> Cache
    Cache --> Store
```

### Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Framework | Next.js 14+ (App Router) | SSR, routing, API routes |
| Styling | Tailwind CSS + Shadcn/UI | Utility-first CSS, customized components |
| State | Zustand | Lightweight global state |
| Auth | Supabase Auth | Email/password authentication |
| Database | Supabase PostgreSQL | Relational data storage |
| File Storage | Cloudflare R2 | Screenshots, large files |
| Icons | Lucide React | Rounded stroke icons |
| PWA | next-pwa | Service worker, manifest |

## Components and Interfaces

### Component Hierarchy

```mermaid
graph TD
    App[App Layout]
    App --> MobileContainer[Mobile Container]
    MobileContainer --> BottomNav[Bottom Navigation]
    MobileContainer --> Pages[Page Content]
    
    Pages --> Home[Home Dashboard]
    Pages --> Groups[Groups List]
    Pages --> Profile[Profile]
    
    Home --> Greeting[Greeting Header]
    Home --> NetWorthCard[Net Worth Card]
    Home --> FilterPills[Filter Pills]
    Home --> ActivityFeed[Activity Feed]
    
    Groups --> GroupCard[Group Card]
    GroupCard --> TabSwitch[Ledger/Campaign Tabs]
    TabSwitch --> LedgerView[Ledger View]
    TabSwitch --> CampaignView[Campaign View]
    
    LedgerView --> ExpenseList[Expense List]
    LedgerView --> BalanceCard[Balance Card]
    LedgerView --> AddExpenseModal[Add Expense Modal]
    
    CampaignView --> ProgressChart[Progress Chart]
    CampaignView --> ParticipantList[Participant List]
    CampaignView --> VerifyModal[Verify Modal]
```

### Core Component Interfaces

```typescript
// Mobile Container - Centers content on desktop
interface MobileContainerProps {
  children: React.ReactNode;
}

// Bottom Navigation
interface BottomNavProps {
  activeTab: 'home' | 'groups' | 'profile';
  onTabChange: (tab: string) => void;
}

// Net Worth Card
interface NetWorthCardProps {
  totalOwed: number;      // Amount user owes others
  totalOwedToYou: number; // Amount others owe user
  currency: string;
}

// Filter Pills
interface FilterPillsProps {
  options: string[];
  selected: string;
  onSelect: (option: string) => void;
}

// Status Pill
interface StatusPillProps {
  status: 'unpaid' | 'pending' | 'verified';
  pulse?: boolean; // For pending state animation
}

// Expense Item
interface ExpenseItemProps {
  expense: Expense;
  currentUserId: string;
}

// Participant Item (Campaign)
interface ParticipantItemProps {
  participant: CampaignParticipant;
  isAdmin: boolean;
  onVerify?: (participantId: string) => void;
}

// Progress Chart
interface ProgressChartProps {
  collected: number;
  target: number;
  currency: string;
}

// Verify Modal
interface VerifyModalProps {
  participant: CampaignParticipant;
  proofUrl: string;
  onAccept: () => void;
  onReject: (reason: string) => void;
  onClose: () => void;
}
```

## Data Models

### Database Schema (Supabase PostgreSQL)

```mermaid
erDiagram
    profiles ||--o{ group_members : "has"
    profiles ||--o{ expenses : "pays"
    profiles ||--o{ expense_splits : "owes"
    profiles ||--o{ campaign_participants : "participates"
    
    groups ||--o{ group_members : "contains"
    groups ||--o{ expenses : "has"
    groups ||--o{ campaigns : "has"
    
    campaigns ||--o{ campaign_participants : "has"
    
    expenses ||--o{ expense_splits : "splits"

    profiles {
        uuid id PK
        string email
        string first_name
        string last_name
        string avatar_url
        timestamp created_at
    }
    
    groups {
        uuid id PK
        string name
        string invite_code UK
        timestamp created_at
    }
    
    group_members {
        uuid id PK
        uuid group_id FK
        uuid user_id FK
        enum role "admin|member"
        timestamp joined_at
    }
    
    expenses {
        uuid id PK
        uuid group_id FK
        uuid paid_by FK
        decimal amount
        string description
        enum split_type "equal|custom"
        timestamp created_at
    }
    
    expense_splits {
        uuid id PK
        uuid expense_id FK
        uuid user_id FK
        decimal amount
        boolean settled
    }
    
    campaigns {
        uuid id PK
        uuid group_id FK
        uuid created_by FK
        string title
        decimal target_amount
        string invite_token UK
        timestamp deadline
        timestamp last_nudge_at
        timestamp created_at
    }
    
    campaign_participants {
        uuid id PK
        uuid campaign_id FK
        uuid user_id FK
        enum status "unpaid|pending|verified"
        string proof_url
        string rejection_reason
        timestamp paid_at
        timestamp verified_at
    }
```

### TypeScript Types

```typescript
// User Profile
interface Profile {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  createdAt: Date;
}

// Group
interface Group {
  id: string;
  name: string;
  inviteCode: string;
  createdAt: Date;
}

// Group Member
interface GroupMember {
  id: string;
  groupId: string;
  userId: string;
  role: 'admin' | 'member';
  joinedAt: Date;
  profile?: Profile; // Joined data
}

// Expense
interface Expense {
  id: string;
  groupId: string;
  paidBy: string;
  amount: number;
  description: string;
  splitType: 'equal' | 'custom';
  createdAt: Date;
  payer?: Profile;    // Joined data
  splits?: ExpenseSplit[];
}

// Expense Split
interface ExpenseSplit {
  id: string;
  expenseId: string;
  userId: string;
  amount: number;
  settled: boolean;
  user?: Profile; // Joined data
}

// Campaign
interface Campaign {
  id: string;
  groupId: string;
  createdBy: string;
  title: string;
  targetAmount: number;
  inviteToken: string;
  deadline?: Date;
  lastNudgeAt?: Date;
  createdAt: Date;
}

// Campaign Participant
interface CampaignParticipant {
  id: string;
  campaignId: string;
  userId: string;
  status: 'unpaid' | 'pending' | 'verified';
  proofUrl?: string;
  rejectionReason?: string;
  paidAt?: Date;
  verifiedAt?: Date;
  user?: Profile; // Joined data
}

// Net Balance (calculated)
interface NetBalance {
  userId: string;
  amount: number; // Positive = owed to user, Negative = user owes
  profile?: Profile;
}

// CSV Import Result
interface CSVImportResult {
  success: number;
  skipped: number;
  errors: string[];
}
```



## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Invite Code Format Validity
*For any* newly created group, the generated invite code SHALL be exactly 6 characters long and contain only alphanumeric characters (a-z, A-Z, 0-9).
**Validates: Requirements 3.1**

### Property 2: Invalid Invite Code Rejection
*For any* invite code that does not match an existing group's code, the system SHALL return an error and not modify any group membership.
**Validates: Requirements 3.3**

### Property 3: Role Assignment Consistency
*For any* user joining a group via invite code, the assigned role SHALL be "member". *For any* user creating a new group, the assigned role SHALL be "admin".
**Validates: Requirements 3.4, 3.5**

### Property 4: Authentication Error Message Safety
*For any* failed authentication attempt (invalid email, wrong password, non-existent user), the error message SHALL be identical and generic, not revealing which credential was incorrect.
**Validates: Requirements 2.4**

### Property 5: Equal Split Calculation Accuracy
*For any* expense with "equal" split type and N participants, each participant's share SHALL equal the total amount divided by N, with any remainder distributed to minimize the maximum difference between shares.
**Validates: Requirements 5.2**

### Property 6: Net Balance Conservation
*For any* group with expenses, the sum of all user net balances SHALL equal zero (money owed equals money to be received).
**Validates: Requirements 5.4**

### Property 7: Balance Display Formatting
*For any* user with a negative net balance, the display SHALL show "[Name] owes [amount]". *For any* user with a positive net balance, the display SHALL show "[Name] is owed [amount]".
**Validates: Requirements 5.5, 5.6**

### Property 8: Expense Chronological Ordering
*For any* list of expenses displayed in the ledger view, the expenses SHALL be sorted by creation date in descending order (newest first).
**Validates: Requirements 5.7**

### Property 9: Campaign Creation Authorization
*For any* user without "admin" role in a group, attempting to create a campaign SHALL fail with an authorization error and not create any campaign record.
**Validates: Requirements 6.2**

### Property 10: Campaign Participant Initialization
*For any* newly created campaign, all participants SHALL have status "unpaid" with null proof_url and null rejection_reason.
**Validates: Requirements 6.3**

### Property 11: Participant List Rendering Completeness
*For any* campaign participant displayed in the list, the rendered output SHALL include the user's avatar (or placeholder) and a status pill matching their current status.
**Validates: Requirements 6.5**

### Property 12: CSV Parsing Validity
*For any* CSV file uploaded for participant import, rows with valid email formats SHALL be added as participants, and rows with invalid email formats SHALL be skipped. The returned result SHALL accurately report the count of successful additions and skipped rows.
**Validates: Requirements 7.1, 7.2**

### Property 13: Campaign Invite Link Join Status
*For any* user joining a campaign via invite link, their initial status SHALL be "unpaid".
**Validates: Requirements 7.4**

### Property 14: Participant Status Grouping
*For any* campaign participant list view, participants SHALL be grouped by status in the order: Unpaid, Pending Proof, Verified.
**Validates: Requirements 7.5**

### Property 15: Proof Upload Status Transition
*For any* participant uploading payment proof, their status SHALL transition from "unpaid" to "pending" and the proof_url SHALL be set to the uploaded file's URL.
**Validates: Requirements 8.2**

### Property 16: Verification Status Transitions
*For any* admin accepting proof, the participant status SHALL transition to "verified" and verified_at SHALL be set. *For any* admin rejecting proof, the participant status SHALL transition to "unpaid", rejection_reason SHALL be set to the provided reason, and proof_url SHALL be cleared.
**Validates: Requirements 8.4, 8.5**

### Property 17: Nudge Targeting and Cooldown
*For any* nudge action, notifications SHALL be sent only to participants with "unpaid" status. After a nudge, the campaign's last_nudge_at SHALL be set to the current timestamp, and subsequent nudge attempts within 24 hours SHALL be rejected.
**Validates: Requirements 9.1, 9.2**

### Property 18: CSV Export Content Completeness
*For any* campaign export, the generated CSV SHALL contain columns for participant name, email, and status, with one row per participant.
**Validates: Requirements 9.4**

### Property 19: Navigation Tab Behavior
*For any* navigation tab tap, the app SHALL navigate to the corresponding route. *For any* active tab, the tab icon/label SHALL be styled with the primary cyan color (#49cbeb).
**Validates: Requirements 10.3, 10.4**

### Property 20: Design System Styling Consistency
*For any* card component, border-radius SHALL be rounded-2xl or rounded-3xl. *For any* button or pill component, border-radius SHALL be rounded-full. *For any* status pill, the background color SHALL match the status: red for unpaid, amber for pending, mint for verified.
**Validates: Requirements 11.1, 11.2, 11.3, 11.6**

### Property 21: Data Serialization Round-Trip
*For any* application data object (Profile, Group, Expense, Campaign, etc.), serializing to JSON and deserializing back SHALL produce an object equivalent to the original.
**Validates: Requirements 12.1, 12.2, 12.3**

## Error Handling

### Client-Side Errors

| Error Type | Handling Strategy | User Feedback |
|------------|-------------------|---------------|
| Network Failure | Queue operation in IndexedDB, retry on reconnect | Toast: "You're offline. Changes will sync when connected." |
| Auth Expired | Redirect to login, preserve intended destination | Toast: "Session expired. Please sign in again." |
| Validation Error | Highlight invalid fields, prevent submission | Inline error messages below fields |
| File Upload Failure | Retry up to 3 times, then show error | Toast: "Upload failed. Please try again." |
| Permission Denied | Show error, don't expose internal details | Toast: "You don't have permission for this action." |

### Server-Side Errors

| Error Type | HTTP Status | Response Format |
|------------|-------------|-----------------|
| Validation Error | 400 | `{ error: "validation", message: string, fields: Record<string, string> }` |
| Unauthorized | 401 | `{ error: "unauthorized", message: "Please sign in" }` |
| Forbidden | 403 | `{ error: "forbidden", message: "Permission denied" }` |
| Not Found | 404 | `{ error: "not_found", message: string }` |
| Rate Limited | 429 | `{ error: "rate_limited", retryAfter: number }` |
| Server Error | 500 | `{ error: "server_error", message: "Something went wrong" }` |

### Offline Queue Strategy

```typescript
interface QueuedOperation {
  id: string;
  type: 'create' | 'update' | 'delete';
  table: string;
  data: Record<string, unknown>;
  timestamp: Date;
  retryCount: number;
}

// Operations queued in IndexedDB when offline
// Processed in order when connection restored
// Conflicts resolved with server-wins strategy
```

## Testing Strategy

### Dual Testing Approach

UniLedger employs both unit testing and property-based testing for comprehensive coverage:

- **Unit Tests**: Verify specific examples, edge cases, and integration points
- **Property-Based Tests**: Verify universal properties that should hold across all inputs

### Testing Framework

- **Unit Testing**: Vitest (fast, ESM-native, compatible with Next.js)
- **Property-Based Testing**: fast-check (TypeScript-native PBT library)
- **Component Testing**: React Testing Library
- **E2E Testing**: Playwright (optional, for critical flows)

### Property-Based Testing Configuration

```typescript
// All property tests run minimum 100 iterations
import fc from 'fast-check';

fc.configureGlobal({
  numRuns: 100,
  verbose: true,
});
```

### Test Organization

```
src/
├── lib/
│   ├── balance.ts
│   ├── balance.test.ts          # Unit tests
│   └── balance.property.test.ts # Property tests
├── components/
│   ├── StatusPill.tsx
│   └── StatusPill.test.tsx      # Component tests
└── app/
    └── api/
        └── groups/
            └── route.test.ts    # API route tests
```

### Property Test Annotation Format

Each property-based test must be tagged with:
```typescript
/**
 * **Feature: uniledger-campus-finance-pwa, Property 6: Net Balance Conservation**
 */
test.prop([...arbitraries])('net balances sum to zero', (...args) => {
  // Test implementation
});
```

### Key Test Categories

1. **Balance Calculations** (Properties 5, 6, 7)
   - Equal split accuracy
   - Net balance conservation
   - Display formatting

2. **Authorization** (Properties 3, 4, 9)
   - Role assignment
   - Campaign creation permissions
   - Error message safety

3. **Status Transitions** (Properties 10, 13, 15, 16)
   - Participant initialization
   - Proof upload transitions
   - Verification workflows

4. **Data Integrity** (Properties 12, 18, 21)
   - CSV parsing
   - Export completeness
   - Serialization round-trip

5. **UI Consistency** (Properties 11, 14, 19, 20)
   - Participant rendering
   - Status grouping
   - Design system compliance
