# Email Setup Guide for Contact Form

The contact form is ready to use, but you need to configure an email service to actually send emails. Here are the most popular options:

## Option 1: SendGrid (Recommended for Beginners)

### Setup Steps:

1. **Create a SendGrid Account**
   - Go to [sendgrid.com](https://sendgrid.com)
   - Sign up for a free account (100 emails/day free tier)

2. **Get API Key**
   - Navigate to Settings > API Keys
   - Create a new API key with "Full Access"
   - Copy the API key (you'll only see it once!)

3. **Verify Sender Email**
   - Go to Settings > Sender Authentication
   - Verify a single sender email address
   - This will be your "from" email

4. **Install SendGrid Package**
   ```bash
   npm install @sendgrid/mail
   ```

5. **Create Environment Variables**
   Create a `.env.local` file in your project root:
   ```env
   SENDGRID_API_KEY=your_api_key_here
   CONTACT_EMAIL=your-email@example.com
   VERIFIED_SENDER_EMAIL=verified-sender@example.com
   ```

6. **Update API Route**
   Replace the TODO section in `/app/api/contact/route.ts` with:

   ```typescript
   import sgMail from '@sendgrid/mail';
   
   sgMail.setApiKey(process.env.SENDGRID_API_KEY!);
   
   const msg = {
     to: process.env.CONTACT_EMAIL!,
     from: process.env.VERIFIED_SENDER_EMAIL!,
     replyTo: email,
     subject: `Portfolio Contact: ${subject}`,
     text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
     html: `
       <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
         <h2 style="color: #333;">New Contact Form Submission</h2>
         <div style="background: #f5f5f5; padding: 20px; border-radius: 5px;">
           <p><strong>Name:</strong> ${name}</p>
           <p><strong>Email:</strong> ${email}</p>
           <p><strong>Subject:</strong> ${subject}</p>
           <hr style="border: 1px solid #ddd;">
           <p><strong>Message:</strong></p>
           <p style="white-space: pre-wrap;">${message}</p>
         </div>
       </div>
     `
   };
   
   await sgMail.send(msg);
   ```

---

## Option 2: Resend (Modern Alternative)

### Setup Steps:

1. **Create Account**
   - Go to [resend.com](https://resend.com)
   - Sign up (3,000 emails/month free)

2. **Get API Key**
   - Go to API Keys section
   - Create a new API key

3. **Install Resend**
   ```bash
   npm install resend
   ```

4. **Environment Variables**
   ```env
   RESEND_API_KEY=your_api_key_here
   CONTACT_EMAIL=your-email@example.com
   ```

5. **Update API Route**
   ```typescript
   import { Resend } from 'resend';
   
   const resend = new Resend(process.env.RESEND_API_KEY);
   
   await resend.emails.send({
     from: 'Portfolio <onboarding@resend.dev>',
     to: process.env.CONTACT_EMAIL!,
     replyTo: email,
     subject: `Portfolio Contact: ${subject}`,
     html: `
       <h2>New Contact Form Submission</h2>
       <p><strong>Name:</strong> ${name}</p>
       <p><strong>Email:</strong> ${email}</p>
       <p><strong>Subject:</strong> ${subject}</p>
       <hr>
       <p><strong>Message:</strong></p>
       <p>${message.replace(/\n/g, '<br>')}</p>
     `
   });
   ```

---

## Option 3: Nodemailer with Gmail

### Setup Steps:

1. **Enable 2-Factor Authentication on Gmail**
   - Go to your Google Account settings
   - Enable 2FA

2. **Create App Password**
   - Go to Security > App passwords
   - Generate a new app password for "Mail"
   - Copy the 16-character password

3. **Install Nodemailer**
   ```bash
   npm install nodemailer
   npm install --save-dev @types/nodemailer
   ```

4. **Environment Variables**
   ```env
   GMAIL_USER=your-email@gmail.com
   GMAIL_APP_PASSWORD=your_16_char_app_password
   CONTACT_EMAIL=your-email@gmail.com
   ```

5. **Update API Route**
   ```typescript
   import nodemailer from 'nodemailer';
   
   const transporter = nodemailer.createTransport({
     service: 'gmail',
     auth: {
       user: process.env.GMAIL_USER,
       pass: process.env.GMAIL_APP_PASSWORD
     }
   });
   
   await transporter.sendMail({
     from: process.env.GMAIL_USER,
     to: process.env.CONTACT_EMAIL,
     replyTo: email,
     subject: `Portfolio Contact: ${subject}`,
     text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
     html: `
       <h2>New Contact Form Submission</h2>
       <p><strong>Name:</strong> ${name}</p>
       <p><strong>Email:</strong> ${email}</p>
       <p><strong>Subject:</strong> ${subject}</p>
       <hr>
       <p><strong>Message:</strong></p>
       <p>${message.replace(/\n/g, '<br>')}</p>
     `
   });
   ```

---

## Option 4: AWS SES (For Production)

### Setup Steps:

1. **Create AWS Account**
   - Sign up at [aws.amazon.com](https://aws.amazon.com)

2. **Set up SES**
   - Go to Amazon SES in AWS Console
   - Verify your domain or email
   - Request production access (starts in sandbox mode)

3. **Get Credentials**
   - Create IAM user with SES permissions
   - Get Access Key ID and Secret Access Key

4. **Install AWS SDK**
   ```bash
   npm install @aws-sdk/client-ses
   ```

5. **Environment Variables**
   ```env
   AWS_REGION=us-east-1
   AWS_ACCESS_KEY_ID=your_access_key
   AWS_SECRET_ACCESS_KEY=your_secret_key
   CONTACT_EMAIL=your-email@example.com
   VERIFIED_SENDER_EMAIL=verified@yourdomain.com
   ```

---

## Testing Your Setup

1. **Start the development server**
   ```bash
   npm run dev
   ```

2. **Navigate to the contact form**
   - Go to `http://localhost:3000`
   - Scroll to the contact section

3. **Submit a test message**
   - Fill out all fields
   - Click "Send Message"
   - Check your email inbox

4. **Check for errors**
   - Open browser console (F12)
   - Check terminal for server logs
   - Look for any error messages

---

## Security Best Practices

1. **Never commit `.env.local` to Git**
   - It's already in `.gitignore`
   - Keep API keys secret

2. **Use environment variables**
   - Never hardcode API keys in code
   - Use different keys for development/production

3. **Rate limiting** (Optional but recommended)
   Install and configure rate limiting:
   ```bash
   npm install express-rate-limit
   ```

4. **CORS Configuration**
   - The API route is already configured for same-origin requests
   - Add CORS headers if needed for external domains

---

## Troubleshooting

### Email not sending?

1. **Check environment variables**
   - Make sure `.env.local` exists
   - Verify all required variables are set
   - Restart dev server after changing `.env.local`

2. **Check API logs**
   - Look at terminal output
   - Check for error messages

3. **Verify email service**
   - Confirm API key is valid
   - Check sender email is verified
   - Ensure you haven't exceeded free tier limits

4. **Check spam folder**
   - Test emails might go to spam
   - Mark as "Not Spam" if found

### Form validation errors?

- Check browser console for client-side errors
- Verify all required fields are filled
- Ensure email format is valid

---

## Production Deployment

When deploying to Vercel, Netlify, or other platforms:

1. **Add environment variables in platform dashboard**
   - Don't rely on `.env.local` in production
   - Add all required env vars in platform settings

2. **Use production API keys**
   - Use separate keys for production
   - Never use development keys in production

3. **Monitor email delivery**
   - Check email service dashboard
   - Set up alerts for failures

4. **Consider upgrading email service plan**
   - Free tiers have sending limits
   - Upgrade if you expect high traffic

---

## Recommended: SendGrid for Most Users

**Why SendGrid?**
- ✅ Easy setup
- ✅ Generous free tier (100 emails/day)
- ✅ Reliable delivery
- ✅ Good documentation
- ✅ Email analytics
- ✅ No credit card required for free tier

**Quick Start:**
```bash
npm install @sendgrid/mail
```

Then follow the SendGrid setup steps above!
