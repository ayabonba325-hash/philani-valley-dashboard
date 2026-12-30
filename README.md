# Philani Valley Mall — Management Dashboard

This project is adapted from the supplied PSmall/Port Shepstone Mall management dashboard. It preserves the existing dashboard modules and management workflows while applying Philani Valley Mall branding and a refreshed evergreen/bronze visual theme.

## Included modules
- Dashboard overview
- Mall operations (maintenance, incidents, cleaning, security and facilities)
- Tenant directory and tenant records
- Leasing applications
- Marketing campaigns
- Events and activities
- Customer enquiries
- Reports and CSV exports
- Staff invitations, roles and module permissions
- System settings
- Management login, password recovery and session protection

## Before connecting Supabase
1. Create or select the dedicated Philani Valley Mall Supabase project.
2. Add the project's URL and publishable/anon key to `supabase.js`. Never use a service-role key in browser code.
3. Create and configure the database tables, relationships, RLS policies, authentication users and storage buckets required by the dashboard.
4. Confirm the `profiles` role setup and `user_module_permissions` policies before inviting staff.
5. Connect the public website's leasing/enquiry forms separately with secure insert-only policies or an Edge Function.

The original dashboard code expects these tables: `profiles`, `user_module_permissions`, `tenants`, `leasing_applications`, `events`, `operations_records`, `promotions`, and `customer_enquiries`. Existing schema assumptions are retained for the Supabase setup stage.

## Run
Serve the folder from a static web host that supports ES modules (for example GitHub Pages). Open `login.html` after Supabase configuration.

**Important:** Supabase is intentionally not connected yet. The original project's credentials have been removed so this dashboard cannot accidentally read or write another mall's data.
