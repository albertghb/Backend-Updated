# 🚀 Render Deployment Checklist

Quick checklist for deploying Impara News backend to Render.

## ✅ Pre-Deployment

- [ ] Code is pushed to GitHub
- [ ] `render.yaml` file exists in project root
- [ ] `.env.example` file exists (don't commit `.env`)
- [ ] CORS origins updated in `server-prisma.js`
- [ ] All dependencies in `package.json`
- [ ] Prisma schema is up to date

## ✅ Render Setup

### Database
- [ ] Created PostgreSQL database on Render
- [ ] Database name: `impara_news`
- [ ] Copied Internal Database URL
- [ ] Database is in same region as web service

### Web Service
- [ ] Created Web Service on Render
- [ ] Connected to GitHub repository
- [ ] Build command: `npm install && npx prisma generate && npx prisma db push`
- [ ] Start command: `npm start`
- [ ] Added environment variables:
  - [ ] `DATABASE_URL` (from database)
  - [ ] `PORT=4001`
  - [ ] `JWT_SECRET` (generated)
  - [ ] `JWT_EXPIRES_IN=7d`
  - [ ] `CORS_ORIGIN` (your frontend URL)
  - [ ] `ALLOWED_USERS=admin@impara.com`
  - [ ] `NODE_VERSION=18.17.0`

## ✅ Post-Deployment

- [ ] Service deployed successfully (check logs)
- [ ] Database connected (look for "✅ Database connected")
- [ ] Server running (look for "🚀 Server running on port")
- [ ] Test API health endpoint: `https://your-app.onrender.com/api/health`
- [ ] Created admin user
- [ ] Inserted sample data (advertisements, auctions)
- [ ] Updated frontend `.env` with production API URL

## ✅ Testing

Test these endpoints:
```bash
# Replace YOUR_APP_NAME with your actual Render app name

# Health check
curl https://YOUR_APP_NAME.onrender.com/api/health

# Get articles
curl https://YOUR_APP_NAME.onrender.com/api/articles

# Get categories
curl https://YOUR_APP_NAME.onrender.com/api/categories

# Get advertisements
curl https://YOUR_APP_NAME.onrender.com/api/advertisements

# Get auctions
curl https://YOUR_APP_NAME.onrender.com/api/auctions
```

## 🔗 Your URLs

Fill these in after deployment:

```
Backend URL: https://_____________________.onrender.com
Database Host: _____________________
Frontend URL: https://_____________________.onrender.com
```

## 📝 Environment Variables Reference

```env
DATABASE_URL=postgresql://user:password@host/impara_news
PORT=4001
JWT_SECRET=your-super-secret-key-here
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://your-frontend.onrender.com
ALLOWED_USERS=admin@impara.com,user@impara.com
NODE_VERSION=18.17.0
NODE_ENV=production
```

## 🆘 Common Issues

### Build Fails
- Check build logs in Render dashboard
- Verify all dependencies are listed in `package.json`
- Ensure `prisma` is in dependencies, not devDependencies

### Database Connection Error
- Verify `DATABASE_URL` is set correctly
- Check database is running
- Ensure database and service are in same region

### CORS Error
- Add frontend URL to `allowedOrigins` in `server-prisma.js`
- Set `CORS_ORIGIN` environment variable
- Redeploy service

### Service Won't Start
- Check logs for errors
- Verify `PORT` environment variable
- Ensure Prisma migrations completed

## 📚 Resources

- [Full Deployment Guide](../DEPLOYMENT_GUIDE.md)
- [Render Documentation](https://render.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)

---

**Last Updated:** November 4, 2025
