# Custodia360 - Railway Deployment

A modern Next.js 15 application for data protection compliance and management, featuring Supabase backend, Resend email service, and Stripe payment integration.

## 🚀 Railway Deployment

This project is optimized for deployment on Railway with the following stack:
- **Frontend**: Next.js 15 with TypeScript
- **Database**: Supabase (PostgreSQL)
- **Email**: Resend
- **Payments**: Stripe
- **Styling**: Tailwind CSS

## ⚡ Quick Railway Deployment

[![Deploy on Railway](https://railway.app/button.svg)](https://railway.app/new/template?template=https://github.com/carnuv-Toqfip-7vahne/custodia360-v890)

## 🔧 Environment Variables

Configure these environment variables in your Railway project:

### Required Variables
```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Resend Email Service
RESEND_API_KEY=your_resend_api_key

# Stripe Payment Processing
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key

# Application Configuration
NEXT_PUBLIC_APP_URL=https://your-railway-app.railway.app
```

## 🛠️ Manual Railway Setup

1. **Create Railway Project**
   ```bash
   railway login
   railway new
   ```

2. **Connect Repository**
   ```bash
   railway link
   railway up
   ```

3. **Set Environment Variables**
   ```bash
   railway variables set NEXT_PUBLIC_SUPABASE_URL=your_value
   railway variables set NEXT_PUBLIC_SUPABASE_ANON_KEY=your_value
   # ... add all other variables
   ```

4. **Deploy**
   ```bash
   railway up
   ```

## 📋 Railway Configuration

The project includes the following Railway-optimized configurations:

### Package.json Scripts
- `dev`: Development server with host binding
- `build`: Production build
- `start`: Production server
- `lint`: ESLint validation

### Build Command
```bash
bun run build
```

### Start Command
```bash
bun run start
```

## 🗄️ Database Setup

1. **Supabase Project Setup**
   - Create a new Supabase project
   - Run the SQL setup from `supabase-setup.sql`
   - Configure RLS policies as needed

2. **Environment Configuration**
   - Copy values from Supabase dashboard
   - Add to Railway environment variables

## 📧 Email Configuration

1. **Resend Setup**
   - Create Resend account
   - Get API key
   - Configure domain (optional)

## 💳 Stripe Configuration

1. **Stripe Account Setup**
   - Create Stripe account
   - Get API keys (test/live)
   - Configure webhooks if needed

## 🔍 Project Structure

```
custodia360/
├── src/
│   ├── app/                    # Next.js 15 App Router
│   │   ├── api/               # API routes
│   │   ├── components/        # React components
│   │   └── ...                # Page routes
│   ├── components/            # Shared components
│   ├── hooks/                 # Custom React hooks
│   ├── lib/                   # Utility libraries
│   └── scripts/              # Setup scripts
├── public/                    # Static assets
├── supabase-setup.sql        # Database schema
├── package.json              # Dependencies
├── next.config.js           # Next.js configuration
└── tailwind.config.js       # Tailwind CSS configuration
```

## 🚦 Health Checks

Railway will automatically health check your deployment. The app responds to:
- `GET /` - Main application
- `GET /api/health` - Health check endpoint (if implemented)

## 📱 Features

- **Data Protection Compliance Management**
- **User Authentication & Authorization**
- **Role-based Dashboards**
- **Email Notifications**
- **Payment Processing**
- **Responsive Design**
- **Dark/Light Mode Support**

## 🛡️ Security

- Environment variables for sensitive data
- Supabase RLS for data protection
- CSRF protection
- Input validation and sanitization

## 📚 Documentation

- [Supabase Setup Guide](SUPABASE-SETUP.md)
- [Deployment Guide](DEPLOYMENT-GUIDE.md)
- [Company Information](EMPRESA-INFO.md)

## 🆘 Support

For Railway deployment issues:
1. Check Railway logs: `railway logs`
2. Verify environment variables
3. Ensure database connectivity
4. Check build logs for errors

## 📄 License

This project is proprietary and confidential.

---

**Version**: 890
**Last Updated**: August 2025
**Deployment Platform**: Railway
