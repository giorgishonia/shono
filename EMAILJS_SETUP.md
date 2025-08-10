# EmailJS Setup Guide for Contact Form

## 🚀 **Free Email Service Setup (200 emails/month)**

Your contact form is now ready to send real emails! Here's how to set it up:

### **Step 1: Create EmailJS Account**
1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click "Sign Up" and create a free account
3. Verify your email

### **Step 2: Create Email Service**
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose "Gmail" (or your preferred email provider)
4. Connect your email account
5. **Copy the Service ID** (looks like: `service_abc123`)

### **Step 3: Create Email Template**
1. Go to "Email Templates"
2. Click "Create New Template"
3. Use this template content:

```html
Subject: New message from {{from_name}} - {{subject}}

Hello {{to_name}},

You received a new message from your portfolio website:

Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
Sent from your portfolio contact form
```

4. **Copy the Template ID** (looks like: `template_xyz789`)

### **Step 4: Get Public Key**
1. Go to "Account" → "API Keys"
2. **Copy your Public Key** (looks like: `user_def456`)

### **Step 5: Update ContactSection.tsx**
Replace these placeholders in `src/components/Portfolio/ContactSection.tsx`:

```typescript
// Replace these with your actual IDs:
'YOUR_SERVICE_ID'     → 'service_abc123'
'YOUR_TEMPLATE_ID'    → 'template_xyz789'
'YOUR_PUBLIC_KEY'     → 'user_def456'
```

### **Step 6: Test the Form**
1. Fill out the contact form
2. Click "Send Message"
3. Check your email inbox
4. You should receive the message!

## ✅ **What You Get:**
- **200 free emails per month**
- **Real email delivery**
- **Professional contact form**
- **No backend needed**
- **Instant setup**

## 🔧 **Troubleshooting:**
- **Check browser console** for errors
- **Verify all IDs** are correct
- **Ensure email service** is connected
- **Check spam folder** for test emails

## 💰 **Cost:**
- **Free tier**: 200 emails/month
- **Paid plans**: Start at $15/month for more emails

Your contact form will now actually send real emails to your inbox! 🎉
