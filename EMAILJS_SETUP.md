# EmailJS Setup Guide

Your contact form is now ready to send emails! Follow these steps to complete the setup:

## Step 1: Create an EmailJS Account
1. Go to [emailjs.com](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email

## Step 2: Get Your Public Key
1. After login, go to **Account** (top right menu)
2. Copy your **Public Key** from the "API Keys" section
3. Replace `'YOUR_PUBLIC_KEY'` in [contact.jsx](src/components/contact.jsx#L8) with this key

## Step 3: Create Email Service
1. In EmailJS dashboard, go to **Email Services**
2. Click **Add Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the setup wizard to connect your email
5. Copy the **Service ID**
6. Replace `'YOUR_SERVICE_ID'` in [contact.jsx](src/components/contact.jsx#L34) with this ID

## Step 4: Create Email Template
1. Go to **Email Templates**
2. Click **Create New Template**
3. Use this template code:

```
From: {{from_email}}
Name: {{from_name}}

Message:
{{message}}
```

4. Set the email recipient to your email address
5. Copy the **Template ID**
6. Replace `'YOUR_TEMPLATE_ID'` in [contact.jsx](src/components/contact.jsx#L35) with this ID

## Step 5: Update Your Email
Replace `'hello@example.com'` in [contact.jsx](src/components/contact.jsx#L40) with your actual email address

## Step 6: Test It!
1. Run `npm run dev`
2. Fill out the contact form
3. Click "Send Message"
4. Check your email - you should receive the message!

---

### Your Contact Form File
Update these three lines in [contact.jsx](src/components/contact.jsx):

- **Line 8:** `emailjs.init('YOUR_PUBLIC_KEY')`
- **Line 34:** `'YOUR_SERVICE_ID'`
- **Line 35:** `'YOUR_TEMPLATE_ID'`
- **Line 40:** `'hello@example.com'` (your email)

That's it! Your contact form will now send emails directly to your inbox.
