# Portfolio Website

A modern, responsive portfolio website built with Next.js 16, TypeScript, and Tailwind CSS. Features a mobile-first design with a fully functional contact form.


## ✨ Features

- ✅ **Responsive Design** - Mobile-first layouts that work on all devices
- ✅ **Contact Form** - Fully functional form with email integration
- ✅ **Modern Stack** - Next.js 16, React 19, TypeScript, Tailwind CSS 4
- ✅ **Accessibility** - WCAG compliant with proper ARIA labels and keyboard navigation
- ✅ **Dark Mode** - Automatic dark mode support
- ✅ **Form Validation** - Client-side and server-side validation
- ✅ **Security** - Input sanitization, XSS protection, and secure API routes
- 🚧 **Resume Download** - Coming soon
- 🚧 **Performance Optimization** - Coming soon

## 🚀 Getting Started

### Prerequisites

- Node.js 20+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and add your email service credentials. See [EMAIL_SETUP.md](./EMAIL_SETUP.md) for detailed instructions.

4. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📧 Email Setup

The contact form requires an email service to function. We support multiple options:

- **SendGrid** (Recommended for beginners - 100 emails/day free)
- **Resend** (Modern alternative - 3,000 emails/month free)
- **Nodemailer with Gmail** (Use your Gmail account)
- **AWS SES** (For production use)

**See [EMAIL_SETUP.md](./EMAIL_SETUP.md) for complete setup instructions.**

### Quick Start with SendGrid

1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Get your API key
3. Install the package:
   ```bash
   npm install @sendgrid/mail
   ```
4. Add to `.env.local`:
   ```env
   SENDGRID_API_KEY=your_api_key
   CONTACT_EMAIL=your-email@example.com
   VERIFIED_SENDER_EMAIL=verified@example.com
   ```
5. Update `/app/api/contact/route.ts` with SendGrid code (see EMAIL_SETUP.md)

## 📁 Project Structure

```
portfolio-website/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts          # Contact form API endpoint
│   ├── components/
│   │   └── ContactForm.tsx       # Contact form component
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage with all sections
├── public/                       # Static assets
├── .env.local.example            # Environment variables template
├── EMAIL_SETUP.md                # Email configuration guide
├── package.json
├── tsconfig.json
└── README.md
```

## 🎨 Customization

### Update Portfolio Content

Edit `/app/page.tsx` to customize:

- **Hero Section** - Your name and title
- **About Section** - Your bio and description
- **Skills Section** - Your technical skills
- **Projects Section** - Your featured projects

- **Contact Section** - Contact form and message


### Styling


The project uses Tailwind CSS 4. Customize:


- **Colors** - Edit `/app/globals.css` CSS variables
- **Components** - Modify Tailwind classes in components
- **Theme** - Update the `@theme` section in `globals.css`

### Add Your Projects


In `/app/page.tsx`, update the projects array:



```typescript
const projects = [

  {
    title: 'Your Project Name',
    description: 'Project description',
    tech: ['Tech1', 'Tech2', 'Tech3']

  },
  // Add more projects...

];
```


## 🛡️ Security Features

- ✅ Input sanitization to prevent XSS attacks
- ✅ Server-side validation
- ✅ Environment variables for sensitive data
- ✅ Rate limiting ready (see EMAIL_SETUP.md)
- ✅ Secure API routes
- ✅ No sensitive data in client-side code

## ♿ Accessibility

- ✅ Semantic HTML
- ✅ ARIA labels and roles
- ✅ Keyboard navigation support
- ✅ Screen reader friendly
- ✅ Focus management
- ✅ Error announcements

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints:

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

All sections adapt to different screen sizes with mobile-first approach.

## 🧪 Testing the Contact Form

1. Start the dev server: `npm run dev`
2. Navigate to the contact section
3. Fill out the form with test data
4. Submit and check:
   - Browser console for client-side logs
   - Terminal for server-side logs
   - Your email inbox for the message

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel dashboard
5. Deploy!

### Environment Variables for Production

In your Vercel/Netlify dashboard, add:

- `SENDGRID_API_KEY` (or your chosen email service key)
- `CONTACT_EMAIL`
- `VERIFIED_SENDER_EMAIL`

## 📚 Learn More

### Next.js Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)
- [Next.js GitHub](https://github.com/vercel/next.js)

### Tailwind CSS

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Tailwind CSS v4 Beta](https://tailwindcss.com/blog/tailwindcss-v4-beta)

### TypeScript

- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🆘 Troubleshooting

### Contact form not sending emails?

1. Check `.env.local` exists and has correct values
2. Restart dev server after changing `.env.local`
3. Verify API key is valid
4. Check email service dashboard for errors
5. See [EMAIL_SETUP.md](./EMAIL_SETUP.md) for detailed troubleshooting

### Build errors?

1. Delete `.next` folder and `node_modules`
2. Run `npm install` again
3. Run `npm run build`

### Styling issues?

1. Make sure Tailwind CSS is properly configured
2. Check `postcss.config.mjs` exists
3. Verify `globals.css` is imported in `layout.tsx`

## 📞 Support

If you have questions or need help:

1. Check [EMAIL_SETUP.md](./EMAIL_SETUP.md) for email configuration
2. Review [Next.js Documentation](https://nextjs.org/docs)
3. Open an issue on GitHub

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
