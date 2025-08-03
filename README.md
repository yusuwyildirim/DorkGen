# DorkGen

<div align="center">
  <img src="logo.png" alt="DorkGen Logo" width="200" height="200">
  <h3>Advanced Google Dork Generator for Security Testing</h3>
  <p>Professional reconnaissance tool for penetration testers and security researchers</p>
</div>

---

## 🎯 Overview

**DorkGen** is a sophisticated Google Dork generator designed specifically for cybersecurity professionals, penetration testers, and security researchers. It provides an intelligent, category-based approach to generating targeted Google search queries (dorks) for security reconnaissance and vulnerability assessment.

## ✨ Features

### 🔍 **Intelligent Dork Generation**
- **25+ Categories**: PDF files, login pages, database exposure, configuration files, and more
- **Smart Algorithm**: Advanced pattern matching and domain-specific optimization
- **Multi-Engine Support**: Google, Yandex, and Bing search integration
- **Custom Keywords**: AI-powered keyword suggestions and custom input support

### 🎯 **Advanced Targeting**
- **Domain Analysis**: Intelligent TLD-based risk assessment
- **Category Optimization**: Specialized dorks for different vulnerability types
- **Bulk Operations**: Generate and manage multiple dorks simultaneously
- **Export Functionality**: Copy individual dorks or export entire lists

### 🛡️ **Security-Focused Categories**
- **File-Based Reconnaissance**: PDF, DOC, XLS, archive files
- **Vulnerability Detection**: Directory listings, exposed configs, database files
- **CMS Detection**: WordPress, Joomla, Drupal identification
- **Authentication Testing**: Login pages, admin panels, password files
- **Information Leakage**: Error messages, debug info, stack traces

### 🤖 **Smart AI Assistant**
- **Intelligent Suggestions**: Context-aware dork recommendations
- **Domain Analysis**: Comprehensive security assessment reports
- **Keyword Generation**: Smart keyword extraction and suggestions
- **Risk Assessment**: Category-based vulnerability scoring

### 🌐 **External Platform Integration**
- **GitHub Search**: Code repository reconnaissance
- **Pastebin Search**: Leaked information discovery
- **LinkedIn Intelligence**: Employee enumeration
- **Reddit Monitoring**: Social media intelligence
- **Wayback Machine**: Historical data analysis
- **Certificate Transparency**: SSL/TLS certificate investigation
- **Shodan Integration**: IoT and infrastructure discovery

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yusuwyildirim/DorkGen.git
   cd dorkgen
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:8080
   ```

### Production Build

```bash
npm run build
npm run preview
```

## 📖 Usage Guide

### Basic Usage

1. **Enter Target Domain**
   - Input the domain you want to investigate (e.g., `example.com`)
   - Ensure you have proper authorization for testing

2. **Select Categories**
   - Choose from 25+ specialized categories
   - Multiple categories can be selected simultaneously
   - Each category contains 10-20 optimized dorks

3. **Generate Dorks**
   - Click "Generate Dorks" to create targeted search queries
   - Review generated dorks in the results panel
   - Use the smart AI assistant for additional suggestions

4. **Execute Searches**
   - Copy individual dorks or export the entire list
   - Search directly on Google, Yandex, or Bing
   - Analyze results for potential security issues

### Advanced Features

#### Smart AI Assistant
- Navigate to the "🤖 Smart Assistant" tab
- Generate intelligent suggestions based on your selections
- Get comprehensive domain analysis reports
- Receive AI-powered keyword recommendations

#### External Platform Integration
- Use the "External Platforms" tab for broader reconnaissance
- Search GitHub for code repositories
- Check Pastebin for leaked information
- Investigate historical data via Wayback Machine

#### Custom Keywords
- Add domain-specific keywords for targeted searches
- Use the AI keyword generator for intelligent suggestions
- Combine custom keywords with category-based dorks

## 🛠️ Technical Architecture

### Frontend Stack
- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Type-safe development with full IntelliSense
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Shadcn/ui**: High-quality, accessible UI components
- **Lucide React**: Beautiful, customizable icons

### Key Components
- **DorkGenerator**: Main application logic and UI
- **AI Service**: Intelligent dork generation algorithms
- **Category System**: Organized vulnerability classification
- **Search Integration**: Multi-engine search capabilities

### Smart Algorithm Features
- **Domain Analysis**: TLD-based categorization and risk assessment
- **Pattern Recognition**: Intelligent dork pattern generation
- **Context Awareness**: Category-specific optimization
- **Randomization**: Varied results for comprehensive coverage

## 📊 Supported Categories

### File-Based Reconnaissance
- PDF Documents
- Office Files (DOC, XLS, PPT)
- Archive Files (ZIP, RAR, 7Z)
- Code Files (PHP, ASP, JSP)
- Database Files (SQL, DB, MDB)

### Vulnerability Detection
- Directory Listings
- Exposed Configurations
- Database Exposure
- Log Files
- Backup Files

### CMS & Framework Detection
- WordPress Detection
- Joomla Detection
- Drupal Detection
- phpinfo() Pages

### Authentication Testing
- Login Pages
- Admin Panels
- Password Files
- User Lists

### Information Leakage
- SQL Errors
- Server Errors
- Stack Traces
- Debug Information

## ⚠️ Legal Disclaimer

**IMPORTANT**: This tool is designed for authorized security testing only.

- ✅ **Authorized Use**: Only test domains you own or have explicit permission to test
- ✅ **Responsible Disclosure**: Report vulnerabilities through proper channels
- ✅ **Legal Compliance**: Ensure compliance with local laws and regulations
- ❌ **Unauthorized Testing**: Do not use on systems without permission
- ❌ **Malicious Intent**: This tool is not intended for illegal activities

Users are solely responsible for ensuring their use of this tool complies with applicable laws and regulations.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests.

### Development Setup
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Follow TypeScript best practices
- Use meaningful variable and function names
- Add comments for complex logic
- Ensure responsive design compatibility

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Yusuf Yıldırım** ([@yusuwyildirim](https://github.com/yusuwyildirim))

- Cybersecurity Professional
- Penetration Testing Specialist
- Open Source Contributor

## 🙏 Acknowledgments

- Security research community for methodology insights
- Open source contributors for foundational libraries
- Penetration testing community for feedback and suggestions

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yusuwyildirim/dorkgen/issues) page
2. Create a new issue with detailed information
3. Contact the author through GitHub

---

<div align="center">
  <p>Made with ❤️ for the cybersecurity community</p>
  <p>⭐ Star this repository if you find it useful!</p>
</div>