🚀 Personal Finance Tracker

A modern Personal Finance Tracker Web App built with React, Tailwind CSS, and Supabase.

Users can:

Register & Login securely
Add income & expense transactions
View financial dashboard
Track savings and financial health score


🧱 Tech Stack

Frontend: React + Vite
Styling: Tailwind CSS
Backend / DB: Supabase
Routing: React Router
Deployment: Netlify


⚙️ Features

🔐 Authentication
User registration & login
Session handling with Supabase
Protected routes

💰 Transactions
Add income / expense
Categorize transactions
Real-time update


📊 Dashboard

Total Income
Total Expenses
Savings
Savings Rate
Financial Health Score


📂 Transaction List

View all transactions
Income (+) and Expense (-) indicator
Sorted by latest


📁 Project Structure

src/
│
├── components/        # Reusable UI (Dashboard, Navbar, etc.)
├── pages/             # Login, Dashboard, Transactions
├── services/          # Supabase API calls
├── context/           # Auth context
├── layouts/           # App layout (Sidebar + Outlet)
│
├── App.jsx
├── main.jsx


🔧 Setup & Run Locally

1️⃣ Clone the repository
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
2️⃣ Install dependencies
npm install
3️⃣ Setup environment variables

## Create a .env file:

VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key

<!-- VITE_SUPABASE_URL=https://bpbxetsyimlgwtcsturv.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_CweP0DQb5GZcQiVtpaYdpQ_U17ZRc5R --> this is mine

👉 Get these from Supabase dashboard

4️⃣ Run the project
npm run dev

👉 App runs on:

http://localhost:5173
🗄️ Database Setup (Supabase)

Create table:

create table transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  type text not null,
  amount numeric not null,
  category text,
  created_at timestamp default now()
);

🔐 Enable RLS
alter table transactions enable row level security;
🔑 Policies
-- Insert
create policy "Insert own data"
on transactions
for insert
to authenticated
with check (auth.uid() = user_id);

-- Select
create policy "Select own data"
on transactions
for select
to authenticated
using (auth.uid() = user_id);

🚀 Deployment (Netlify)

add this on public file to avoid 404 render error


Build project
npm run build
Deploy via CLI
netlify deploy --prod --dir=dist
Fix routing (important)

Create file:

public/_redirects

Add:

/* /index.html 200

public/netlify.toml

Add:
[build]
  command = "CI='' npm run build"
  publish = "/build"
  base ="/"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

🔄 How It Works
User logs in via Supabase Auth
JWT session is stored
Transactions saved in Supabase DB
Dashboard calculates:
Income
Expense
Savings
Health Score
Data fetched per user using user_id


🎯 Key Highlights

Clean UI with Tailwind CSS
Secure authentication (Supabase)
Real-time updates
Responsive dashboard
Modular code structure

🚀 Future Improvements

Charts (Bar / Pie)
Filters (monthly / category)
Export data (CSV)
Notifications
Dark mode 🌙
🙌 Author

Naveen Kumar

⭐ If you like this project

Give it a ⭐ on GitHub 😊