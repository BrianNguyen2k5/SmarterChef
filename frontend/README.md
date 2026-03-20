# Sample component

+ `./src/components/Sample.tsx`: code of this component
+ `./src/app/page.tsx`: import component you just created and use it in the main page
---

# Build Frontend with Next.js
```bash
    cd frontend
    npm run dev
```

# Create frontend folder with Nextjs

1. Create a new directory for your frontend project:
   ```bash
   mkdir frontend
   cd frontend
   ```
2. Initialize a new Next.js project:
   ```bash
    npx create-next-app@latest .
    ```
+ Typescript vì nó cung cấp tính năng kiểm tra kiểu tĩnh, giúp phát hiện lỗi sớm và cải thiện khả năng bảo trì mã nguồn.
+ ESLint để đảm bảo mã nguồn tuân thủ các quy tắc và tiêu chuẩn nhất định, giúp cải thiện chất lượng mã.

3. Install necessary dependencies:
    ```bash
    npm install axios swr
    ```
4. Start the development server:
    ```bash
    npm run dev
    ```
5. Open your browser and navigate to `http://localhost:3000` to see your Next.js application running.

---
# Develop Frontend with Next.js

1. Dev components in src/components
2. Main page in src/app/page.tsx
3. Style your components using CSS modules or styled-components.

---
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
