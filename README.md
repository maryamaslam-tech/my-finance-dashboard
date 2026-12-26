# 💰 Personal Finance Dashboard | React + TypeScript

A simple and responsive **Personal Finance Dashboard** built with React, TypeScript, and Bootstrap. This application allows users to manage income and expenses, track their available balance, and organize transactions through an interactive dashboard.

This is my **first project using TypeScript with React**, built as part of my journey from JavaScript to TypeScript and to gain practical experience with type-safe React development.

## 🌐 Live Demo

[View Personal Finance Dashboard](https://my-finance-dashboard0.netlify.app/)

## ✨ Features

### Transaction Management

- Add new income and expense transactions.
- Delete existing transactions.
- Assign categories to transactions.
- Display transactions in a table.
- Show an empty-state message when no transactions exist.

### Finance Overview

- Calculate total income automatically.
- Calculate total expenses automatically.
- Display available balance.
- Format amounts using Pakistani Rupees (PKR).

### Form Handling

- Controlled form inputs using React `useState`.
- Validate required fields.
- Validate transaction amounts.
- Select transaction types (Income or Expense).
- Reset the form after successful submission.

### User Interface

- Responsive dashboard layout.
- Reusable React components.
- Bootstrap styling.
- Color-coded income and expense indicators.
- Responsive transaction table.

## 🛠️ Tech Stack

| Technology  | Purpose                          |
| ----------- | -------------------------------- |
| React.js    | Frontend library                 |
| TypeScript  | Static typing                    |
| Bootstrap   | UI styling and responsive layout |
| JavaScript  | Application logic                |
| React Hooks | State management                 |

## 📁 Project Structure

```text
personal-finance-dashboard/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── FinanceStats.tsx
│   │   ├── EmptyTransaction.tsx
│   │   ├── TransactionForm.tsx
│   │   └── TransactionList.tsx
│   │
│   ├── types/
│   │   └── transaction.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd personal-finance-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

## 🧠 What I Learned

Building this project helped me practice several important concepts:

- TypeScript interfaces and type definitions.
- Union types for defining transaction types.
- Type-safe React component props.
- React state management using `useState`.
- Typed form event handling.
- Controlled components and form validation.
- Passing data between components using callback functions.
- Lifting state up to share data between components.
- Immutable state updates using the spread operator and array methods.
- Reusable component architecture.
