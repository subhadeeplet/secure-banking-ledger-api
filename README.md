# Secure Banking Ledger API

A backend banking API built with Node.js, Express.js, MongoDB, Mongoose, and JWT authentication.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/subhadeeplet/secure-banking-ledger-api)

## Features

- User registration and login
- JWT authentication with protected routes
- Token blacklist logout
- Account creation and account balance lookup
- Ledger-based balance calculation
- Fund transfers using debit and credit ledger entries
- MongoDB session transactions for atomic transfers
- Idempotency keys to prevent duplicate transaction processing
- Email notifications for registration and transactions

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Nodemailer

## Project Structure

```text
src/
  app.js
  config/
    db.js
  controllers/
    account.controller.js
    auth.controller.js
    transaction.controller.js
  middleware/
    auth.middleware.js
  models/
    account.model.js
    blackList.model.js
    ledger.model.js
    transaction.model.js
    user.model.js
  routes/
    account.routes.js
    auth.routes.js
    transaction.routes.js
  services/
    email.service.js
server.js
```

## Local Setup

```bash
npm install
copy .env.example .env
npm run dev
```

## Deploy On Render

1. Create a MongoDB Atlas database and copy the connection string.
2. Click the **Deploy to Render** button above.
3. Add these environment variables in Render:

```text
MONGO_URI
JWT_SECRET
EMAIL_USER
CLIENT_ID
CLIENT_SECRET
REFRESH_TOKEN
```

4. Deploy the service.
5. Test the live API root URL:

```text
GET https://your-service-name.onrender.com/
```

## Environment Variables

```text
MONGO_URI=
JWT_SECRET=
PORT=
EMAIL_USER=
CLIENT_ID=
CLIENT_SECRET=
REFRESH_TOKEN=
```

## API Routes

### Auth

```text
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
```

### Accounts

```text
POST /api/accounts
GET /api/accounts
GET /api/accounts/balance/:accountId
```

### Transactions

```text
POST /api/transactions
POST /api/transactions/system/initial-funds
```

## Resume Description

Built a secure banking ledger REST API using Node.js, Express.js, MongoDB, Mongoose, and JWT authentication. Implemented account management, protected routes, token blacklist logout, immutable ledger entries, MongoDB transactions, idempotency keys, balance calculation from ledger records, and email notifications.
