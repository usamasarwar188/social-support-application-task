# Social Support Application

A modern, responsive government social support portal built with React 19, Material-UI, and AI assistance features.

## 🚀 Features

- **Multi-step Form Wizard**: 3-step application process with progress tracking
- **AI Integration**: OpenAI GPT-3.5-turbo powered "Help Me Write" assistance
- **Internationalization**: English and Arabic (RTL) language support
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Form Validation**: Comprehensive client-side validation with React Hook Form
- **Local Storage**: Automatic form progress saving
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation

## 🛠️ Tech Stack

- **React 19** - Latest React with concurrent features
- **Vite** - Fast build tool and development server
- **Material-UI (MUI)** - Professional UI component library
- **React Hook Form** - Efficient form state management
- **React Router DOM** - Client-side routing
- **React-i18next** - Internationalization
- **OpenAI API** - AI text generation assistance

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/usamasarwar188/social-support-application-task.git
   cd social-support-application-task
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up OpenAI API (Optional)**

   To enable real AI assistance, create a `.env` file in the frontend directory:

   ```bash
   # .env
   VITE_OPENAI_API_KEY=your_openai_api_key_here
   ```

   Get your API key from: https://platform.openai.com/api-keys

   **Note**: Without an API key, the app will run in demo mode with sample responses.

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔧 Configuration

### OpenAI API Setup

1. **Get an API Key**:

   - Visit [OpenAI Platform](https://platform.openai.com/api-keys)
   - Create a new API key
   - Copy the key (starts with `sk-`)

2. **Configure Environment**:

   ```bash
   # Create .env file in frontend directory
   echo "VITE_OPENAI_API_KEY=sk-your-actual-key-here" > .env
   ```

3. **Restart Development Server**:
   ```bash
   npm run dev
   ```
