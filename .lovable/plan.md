

# Set Up Super Admin Account

## What We're Doing

Create an admin account with `info@thefitnessreligioncompany.com.ng` as the super admin for the platform — granting access to the full admin dashboard (registrations, CMS content, hubs, users, contacts).

## Steps

### 1. Create the account
- The client needs to sign up at `/auth` using email `info@thefitnessreligioncompany.com.ng` with a password of their choice
- The `handle_new_user` trigger will auto-create a profile entry

### 2. Assign admin role
- Once the account exists, insert a row into `user_roles` table: `(user_id, role) = (<new_user_id>, 'admin')`
- This grants access to all `/admin/*` routes including the CMS at `/admin/content`

### 3. Verify access
- Log in with the new credentials and confirm `/admin` dashboard loads with all cards (Registrations, Hubs, Users, Contacts, Content Manager)

## Important Note

The account must be created first (sign up via `/auth`) before the admin role can be assigned — the `user_roles` table references `auth.users`. I'll handle the role assignment via a database insert after signup.

