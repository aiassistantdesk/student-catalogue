# Student Catalogue 📚

A modern web application for teachers to manage student information, built with React Native Web, Firebase, and TypeScript.

**Live Application**: https://student-catalogue.web.app

---

## 🚀 Features

- **Student Management**: Add, edit, view, and delete student records
- **Register Number System**: Simplified student identification
- **Comprehensive Student Data**: Track academic, personal, and family information
- **Google Authentication**: Secure sign-in with Google accounts
- **Teacher Profiles**: Personalized dashboard for each teacher
- **Data Export**: Export student data to CSV format
- **Responsive Design**: Works seamlessly on desktop and mobile browsers
- **Real-time Sync**: Data synced across devices via Firestore

---

## 📋 Student Information Tracked

- **Basic Info**: Name, Register Number, Roll Number, Class, Division
- **Government IDs**: Saral ID, Apar ID, PEN Number, Aadhaar Number
- **Personal Details**: Gender, Birth Date, Blood Group, Mother Tongue, Religion, Caste Category
- **Physical Attributes**: Height, Weight (optional)
- **Family Details**: Parents' names and contact numbers
- **Financial**: Bank account information (optional)
- **Address**: Full residential address

---

## 🛠️ Tech Stack

- **Frontend**: React Native Web, TypeScript, NativeWind (Tailwind CSS)
- **Backend**: Firebase (Firestore, Authentication, Hosting)
- **Authentication**: Google Sign-In
- **State Management**: React Context API
- **Form Validation**: Zod + React Hook Form
- **Build Tool**: Expo
- **Icons**: Lucide React Native

---

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Firebase account
- Google Cloud account (for OAuth)

### Setup

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd classroom-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Copy `.env.example` to `.env`
   - Update with your Firebase project credentials:
   ```bash
   EXPO_PUBLIC_FIREBASE_API_KEY=your_api_key
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=student-catalogue.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=student-catalogue
   # ... other credentials
   ```

4. **Configure Google OAuth**
   - Set up OAuth 2.0 credentials in Google Cloud Console
   - Add your Web Client ID to `.env`:
   ```bash
   EXPO_PUBLIC_GOOGLE_CLIENT_ID=your_client_id
   ```

5. **Start development server**
   ```bash
   npm start
   # or
   npx expo start
   ```

---

## 🌐 Deployment

### Deploy to Firebase Hosting

1. **Build for web**
   ```bash
   npx expo export --platform web
   ```

2. **Deploy to Firebase**
   ```bash
   firebase deploy --only hosting
   ```

3. **Deploy Firestore rules**
   ```bash
   firebase deploy --only firestore
   ```

Your app will be live at: `https://student-catalogue.web.app`

---

## 🔐 Security

### Firebase Security Rules
- Students can only be accessed by their assigned teacher
- Teachers can only read/write their own profile
- All operations require authentication

### Data Privacy
- Sensitive student information is secured
- Aadhaar numbers are validated and protected
- Bank account information is optional and encrypted in transit

---

## 📱 Usage

### For Teachers

1. **Sign In**
   - Visit https://student-catalogue.web.app
   - Click "Sign in with Google"
   - Authorize with your Google account

2. **Create Profile** (First-time users)
   - Enter your name, subject, school details
   - Set your class and division
   - Select academic year

3. **Manage Students**
   - **Add Student**: Click "+" button, fill in the form
   - **View Student**: Click on student card for detailed profile
   - **Edit Student**: Click edit icon on student card
   - **Delete Student**: Click delete icon (with confirmation)

4. **Filter & Sort**
   - Search by name or register number
   - Filter by gender, caste category, blood group
   - Sort by name, roll number, or age

5. **Export Data**
   - Go to Settings
   - Click "Export Students to CSV"
   - Download and save the file

---

## 📂 Project Structure

```
classroom-dashboard/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── students/    # Student-specific components
│   │   ├── teachers/    # Teacher-specific components
│   │   └── ui/          # Base UI components
│   ├── contexts/        # React Context providers
│   ├── navigation/      # Navigation configuration
│   ├── screens/         # Screen components
│   ├── services/        # Firebase services
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   └── config/          # Configuration files
├── firestore.rules      # Firestore security rules
├── firebase.json        # Firebase configuration
└── .env                 # Environment variables
```

---

## 🔧 Configuration

### Firebase Project
- **Project ID**: student-catalogue
- **Hosting URL**: https://student-catalogue.web.app
- **Console**: https://console.firebase.google.com/project/student-catalogue

### Environment Variables
See `.env.example` for required environment variables.

---

## 📝 Scripts

- `npm start` - Start Expo development server
- `npm run web` - Start web development server
- `npx expo export --platform web` - Build for production
- `firebase deploy --only hosting` - Deploy to Firebase Hosting
- `firebase deploy --only firestore` - Deploy Firestore rules

---

## 🐛 Troubleshooting

### Google Sign-In Issues
If you see `auth/unauthorized-domain` error:
1. Add your domain to Firebase Authentication authorized domains
2. Update OAuth consent screen in Google Cloud Console
3. Verify OAuth client authorized JavaScript origins

### Build Issues
If Metro bundler uses wrong configuration:
1. Clear all caches: `rm -rf .expo dist node_modules/.cache`
2. Rebuild: `npx expo export --platform web --clear`

For detailed troubleshooting, see `MIGRATION_COMPLETE.md`

---

## 📚 Documentation

- [Migration Guide](./MIGRATION_COMPLETE.md) - Project migration details
- [Connection Verification](./CONNECTION_VERIFICATION.md) - Verify project connections
- [Deployment Guide](./Guide/DEPLOYMENT_GUIDE.md) - Detailed deployment instructions
- [Setup Checklist](./Guide/SETUP_CHECKLIST.md) - Initial setup guide

---

## 🤝 Contributing

This is a private educational project. For questions or issues, please contact the repository owner.

---

## 📄 License

This project is for educational purposes.

---

## 📞 Support

- **Live App**: https://student-catalogue.web.app
- **Firebase Console**: https://console.firebase.google.com/project/student-catalogue
- **Issues**: Check troubleshooting section or contact admin

---

## 🎯 Roadmap

- [ ] Add attendance tracking
- [ ] Implement grade management
- [ ] Add parent portal access
- [ ] Mobile app (iOS/Android)
- [ ] Bulk student import
- [ ] Performance reports
- [ ] Multi-language support

---

## ✨ Recent Updates

### October 30, 2025
- ✅ Migrated to new Firebase project: student-catalogue
- ✅ Changed Register Name → Register Number (simplified)
- ✅ Updated caste category: EWS → NT
- ✅ Removed Firebase Storage (text-only data)
- ✅ Updated all documentation
- ✅ Deployed to https://student-catalogue.web.app

---

**Built with ❤️ for Teachers**

*Empowering educators with modern tools for student management*
