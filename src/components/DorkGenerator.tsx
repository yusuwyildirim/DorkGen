import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Search, Shield, Target, FileText, Database, AlertTriangle, Server, Lock, Key, Bug, Code, Settings, Archive, Eye, ExternalLink, Users, MessageSquare, Clock, Award, Cpu, Copy, Brain, Sparkles, Lightbulb, Zap, RefreshCw } from "lucide-react";

const DORK_CATEGORIES = {
  "Dosya Tabanlı Dorklar": {
    "PDF Dosyaları": {
      icon: FileText,
      dorks: [
        'site:{domain} filetype:pdf',
        'site:{domain} filetype:pdf "confidential"',
        'site:{domain} filetype:pdf "internal"',
        'site:{domain} filetype:pdf "password"',
        'site:{domain} filetype:pdf "private"',
        'site:{domain} filetype:pdf "restricted"',
        'site:{domain} filetype:pdf "secret"',
        'site:{domain} filetype:pdf "sensitive"',
        'site:{domain} filetype:pdf "classified"',
        'site:{domain} filetype:pdf "proprietary"',
        'site:{domain} filetype:pdf "financial"',
        'site:{domain} filetype:pdf "budget"',
        'site:{domain} filetype:pdf "salary"',
        'site:{domain} filetype:pdf "invoice"',
        'site:{domain} filetype:pdf "contract"'
      ]
    },
    "Office Dosyaları": {
      icon: FileText,
      dorks: [
        'site:{domain} (ext:docx OR ext:xlsx OR ext:pptx)',
        'site:{domain} filetype:doc',
        'site:{domain} filetype:docx',
        'site:{domain} filetype:xls',
        'site:{domain} filetype:xlsx',
        'site:{domain} filetype:ppt',
        'site:{domain} filetype:pptx',
        'site:{domain} filetype:rtf',
        'site:{domain} filetype:odt',
        'site:{domain} filetype:ods',
        'site:{domain} filetype:odp',
        'site:{domain} filetype:csv',
        'site:{domain} filetype:xml'
      ]
    },
    "Arşiv Dosyaları": {
      icon: Archive,
      dorks: [
        'site:{domain} (ext:zip OR ext:rar OR ext:7z)',
        'site:{domain} filetype:zip',
        'site:{domain} filetype:rar',
        'site:{domain} filetype:7z',
        'site:{domain} filetype:tar',
        'site:{domain} filetype:gz',
        'site:{domain} filetype:bz2',
        'site:{domain} filetype:tar.gz',
        'site:{domain} filetype:backup',
        'site:{domain} filetype:bak'
      ]
    },
    "Kod Dosyaları": {
      icon: Code,
      dorks: [
        'site:{domain} (ext:php OR ext:asp OR ext:jsp)',
        'site:{domain} filetype:php',
        'site:{domain} filetype:asp',
        'site:{domain} filetype:aspx',
        'site:{domain} filetype:jsp',
        'site:{domain} filetype:js',
        'site:{domain} filetype:py',
        'site:{domain} filetype:rb',
        'site:{domain} filetype:pl',
        'site:{domain} filetype:sh',
        'site:{domain} filetype:bat',
        'site:{domain} filetype:ps1'
      ]
    },
    "Veritabanı Dosyaları": {
      icon: Database,
      dorks: [
        'site:{domain} (ext:sql OR ext:db OR ext:mdb)',
        'site:{domain} filetype:sql',
        'site:{domain} filetype:db',
        'site:{domain} filetype:mdb',
        'site:{domain} filetype:sqlite',
        'site:{domain} filetype:dbf',
        'site:{domain} filetype:dump',
        'site:{domain} filetype:backup'
      ]
    }
  },
  "Zafiyet Tespiti": {
    "Directory Listing": {
      icon: Eye,
      dorks: [
        'site:{domain} intitle:"Index of"',
        'site:{domain} intitle:"directory listing"',
        'site:{domain} intitle:"Index of /"',
        'site:{domain} intitle:"Apache" "Index of"',
        'site:{domain} intitle:"Index of" "Parent Directory"',
        'site:{domain} intitle:"Index of" "Last modified"',
        'site:{domain} intitle:"Index of" inurl:admin',
        'site:{domain} intitle:"Index of" inurl:backup',
        'site:{domain} intitle:"Index of" inurl:config',
        'site:{domain} intitle:"Index of" inurl:log'
      ]
    },
    "Exposed Config": {
      icon: Settings,
      dorks: [
        'site:{domain} (ext:env OR ext:ini OR ext:conf)',
        'site:{domain} filetype:env',
        'site:{domain} filetype:ini',
        'site:{domain} filetype:conf',
        'site:{domain} filetype:config',
        'site:{domain} filetype:cfg',
        'site:{domain} inurl:config.php',
        'site:{domain} inurl:configuration.php',
        'site:{domain} inurl:settings.php',
        'site:{domain} inurl:wp-config.php'
      ]
    },
    "Database Exposure": {
      icon: Database,
      dorks: [
        'site:{domain} inurl:phpmyadmin',
        'site:{domain} intitle:"phpMyAdmin"',
        'site:{domain} intitle:"Adminer"',
        'site:{domain} intitle:"Database"',
        'site:{domain} intext:"mysql_connect"',
        'site:{domain} intext:"mysqli_connect"',
        'site:{domain} intext:"pg_connect"',
        'site:{domain} inurl:mysql',
        'site:{domain} inurl:database'
      ]
    },
    "Log Files": {
      icon: FileText,
      dorks: [
        'site:{domain} (ext:log OR inurl:logs)',
        'site:{domain} filetype:log',
        'site:{domain} inurl:logs',
        'site:{domain} inurl:error.log',
        'site:{domain} inurl:access.log',
        'site:{domain} inurl:error_log',
        'site:{domain} inurl:debug.log',
        'site:{domain} inurl:system.log',
        'site:{domain} filetype:log "password"'
      ]
    },
    "Backup Files": {
      icon: Archive,
      dorks: [
        'site:{domain} (inurl:backup OR ext:bak)',
        'site:{domain} inurl:backup',
        'site:{domain} filetype:bak',
        'site:{domain} filetype:backup',
        'site:{domain} filetype:old',
        'site:{domain} filetype:orig',
        'site:{domain} filetype:tmp',
        'site:{domain} inurl:old',
        'site:{domain} inurl:copy'
      ]
    }
  },
  "CMS ve Framework": {
    "WordPress Detection": {
      icon: Shield,
      dorks: [
        'site:{domain} inurl:wp-admin',
        'site:{domain} inurl:wp-login',
        'site:{domain} inurl:wp-content',
        'site:{domain} inurl:wp-includes',
        'site:{domain} inurl:wp-config.php',
        'site:{domain} inurl:wp-json',
        'site:{domain} intext:"Powered by WordPress"',
        'site:{domain} inurl:xmlrpc.php',
        'site:{domain} inurl:wp-cron.php',
        'site:{domain} inurl:readme.html'
      ]
    },
    "Joomla Detection": {
      icon: Shield,
      dorks: [
        'site:{domain} inurl:administrator',
        'site:{domain} inurl:administrator/index.php',
        'site:{domain} intext:"Powered by Joomla"',
        'site:{domain} inurl:components/com_',
        'site:{domain} inurl:modules/mod_',
        'site:{domain} inurl:plugins/plg_',
        'site:{domain} inurl:templates/',
        'site:{domain} filetype:xml "Joomla"'
      ]
    },
    "Drupal Detection": {
      icon: Shield,
      dorks: [
        'site:{domain} inurl:user/login',
        'site:{domain} intext:"Powered by Drupal"',
        'site:{domain} inurl:sites/default',
        'site:{domain} inurl:modules/',
        'site:{domain} inurl:themes/',
        'site:{domain} inurl:includes/',
        'site:{domain} inurl:misc/',
        'site:{domain} inurl:CHANGELOG.txt'
      ]
    },
    "phpinfo() Pages": {
      icon: Bug,
      dorks: [
        'site:{domain} intext:"PHP Version"',
        'site:{domain} inurl:phpinfo.php',
        'site:{domain} intitle:"phpinfo()"',
        'site:{domain} intext:"System" "Build Date"',
        'site:{domain} intext:"PHP API"',
        'site:{domain} inurl:info.php',
        'site:{domain} inurl:test.php',
        'site:{domain} inurl:install.php'
      ]
    }
  },
  "Kimlik Doğrulama": {
    "Login Pages": {
      icon: Lock,
      dorks: [
        'site:{domain} (inurl:login OR inurl:signin)',
        'site:{domain} inurl:login',
        'site:{domain} inurl:signin',
        'site:{domain} intitle:"login"',
        'site:{domain} intitle:"sign in"',
        'site:{domain} intext:"admin login"',
        'site:{domain} inurl:auth',
        'site:{domain} inurl:authentication',
        'site:{domain} inurl:user',
        'site:{domain} inurl:member'
      ]
    },
    "Admin Panels": {
      icon: Key,
      dorks: [
        'site:{domain} (inurl:admin OR intitle:admin)',
        'site:{domain} inurl:admin',
        'site:{domain} inurl:administrator',
        'site:{domain} intitle:"admin"',
        'site:{domain} intitle:"administrator"',
        'site:{domain} inurl:dashboard',
        'site:{domain} inurl:control',
        'site:{domain} inurl:panel',
        'site:{domain} inurl:cpanel'
      ]
    },
    "Password Files": {
      icon: Shield,
      dorks: [
        'site:{domain} intext:password',
        'site:{domain} filetype:txt "password"',
        'site:{domain} filetype:log "password"',
        'site:{domain} filetype:cfg "password"',
        'site:{domain} intext:"password="',
        'site:{domain} intext:"pwd="',
        'site:{domain} intext:"passwd="',
        'site:{domain} intext:"pass="'
      ]
    },
    "User Lists": {
      icon: Users,
      dorks: [
        'site:{domain} intext:"user" ext:txt',
        'site:{domain} filetype:txt "username"',
        'site:{domain} filetype:csv "user"',
        'site:{domain} intext:"username="',
        'site:{domain} intext:"user="',
        'site:{domain} intext:"login="',
        'site:{domain} intext:"email="'
      ]
    }
  },
  "Hata ve Bilgi Sızıntıları": {
    "SQL Errors": {
      icon: AlertTriangle,
      dorks: [
        'site:{domain} intext:"SQL error"',
        'site:{domain} intext:"SQL syntax error"',
        'site:{domain} intext:"mysql_fetch"',
        'site:{domain} intext:"Warning: mysql"',
        'site:{domain} intext:"error in your SQL syntax"',
        'site:{domain} intext:"ORA-"',
        'site:{domain} intext:"Microsoft OLE DB Provider"',
        'site:{domain} intext:"ODBC SQL Server Driver"',
        'site:{domain} intext:"PostgreSQL query failed"'
      ]
    },
    "Server Errors": {
      icon: Server,
      dorks: [
        'site:{domain} intext:"Warning" ext:php',
        'site:{domain} intext:"Fatal error"',
        'site:{domain} intext:"Parse error"',
        'site:{domain} intext:"Notice:"',
        'site:{domain} intext:"Undefined variable"',
        'site:{domain} intext:"Call to undefined function"',
        'site:{domain} intext:"Cannot connect to MySQL"',
        'site:{domain} intext:"Access denied for user"'
      ]
    },
    "Stack Traces": {
      icon: Bug,
      dorks: [
        'site:{domain} intext:"Exception"',
        'site:{domain} intext:"Stack trace"',
        'site:{domain} intext:"Traceback"',
        'site:{domain} intext:"at line"',
        'site:{domain} intext:"thrown in"',
        'site:{domain} intext:"on line"',
        'site:{domain} intext:"error on line"'
      ]
    },
    "Debug Info": {
      icon: Bug,
      dorks: [
        'site:{domain} intext:"Debug"',
        'site:{domain} intext:"debug mode"',
        'site:{domain} intext:"debugging"',
        'site:{domain} intext:"debug=true"',
        'site:{domain} intext:"debug=1"',
        'site:{domain} intext:"debug information"',
        'site:{domain} intext:"debug output"'
      ]
    }
  }
};

export const DorkGenerator = () => {
  const [domain, setDomain] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [customKeywords, setCustomKeywords] = useState("");
  const [generatedDorks, setGeneratedDorks] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("generator");
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([]);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string>("");
  const [showAISuggestions, setShowAISuggestions] = useState(false);
  const { toast } = useToast();

  const validateDomain = (domain: string): boolean => {
    const domainRegex = /^(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)*[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
    return domainRegex.test(domain);
  };

  const handleCategoryToggle = (categoryPath: string) => {
    setSelectedCategories(prev =>
      prev.includes(categoryPath)
        ? prev.filter(c => c !== categoryPath)
        : [...prev, categoryPath]
    );
  };

  const generateDorks = () => {
    if (!domain.trim()) {
      toast({
        title: "Hata",
        description: "Lütfen taranacak domain adresini girin",
        variant: "destructive"
      });
      return;
    }

    if (!validateDomain(domain)) {
      toast({
        title: "Geçersiz Domain",
        description: "Lütfen geçerli bir domain adresi girin",
        variant: "destructive"
      });
      return;
    }

    let dorks: string[] = [];

    // Seçili kategorilerden dork'ları topla
    selectedCategories.forEach(categoryPath => {
      const [mainCategory, subCategory] = categoryPath.split('.');
      const categoryData = DORK_CATEGORIES[mainCategory as keyof typeof DORK_CATEGORIES];
      if (categoryData && subCategory) {
        const subCategoryData = categoryData[subCategory as keyof typeof categoryData] as any;
        if (subCategoryData && subCategoryData.dorks) {
          const categoryDorks = subCategoryData.dorks.map((dork: string) =>
            dork.replace('{domain}', domain)
          );
          dorks.push(...categoryDorks);
        }
      }
    });

    // Özel anahtar kelimelerden dork'lar oluştur
    if (customKeywords.trim()) {
      const keywords = customKeywords.split(',').map(k => k.trim()).filter(k => k);
      keywords.forEach(keyword => {
        dorks.push(`site:${domain} "${keyword}"`);
        dorks.push(`site:${domain} inurl:${keyword}`);
        dorks.push(`site:${domain} intitle:"${keyword}"`);
        dorks.push(`site:${domain} intext:"${keyword}"`);
      });
    }

    if (dorks.length === 0) {
      toast({
        title: "Parametre Yok",
        description: "Lütfen en az bir kategori seçin veya özel anahtar kelime ekleyin",
        variant: "destructive"
      });
      return;
    }

    setGeneratedDorks(dorks);
    toast({
      title: "Dork'lar Oluşturuldu",
      description: `${domain} için ${dorks.length} Google dork oluşturuldu`,
    });
  };

  const copyToClipboard = (dork: string) => {
    navigator.clipboard.writeText(dork);
    toast({
      title: "Kopyalandı",
      description: "Dork panoya kopyalandı",
    });
  };

  const copyAllDorks = () => {
    const allDorks = generatedDorks.join('\n');
    navigator.clipboard.writeText(allDorks);
    toast({
      title: "Tümü Kopyalandı",
      description: `${generatedDorks.length} dork panoya kopyalandı`,
    });
  };

  const openInGoogle = (dork: string) => {
    const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(dork)}`;
    window.open(googleUrl, '_blank');
  };

  const openInYandex = (dork: string) => {
    const yandexUrl = `https://yandex.com/search/?text=${encodeURIComponent(dork)}`;
    window.open(yandexUrl, '_blank');
  };

  const openInBing = (dork: string) => {
    const bingUrl = `https://www.bing.com/search?q=${encodeURIComponent(dork)}`;
    window.open(bingUrl, '_blank');
  };

  const searchInGithub = () => {
    const githubUrl = `https://github.com/search?q=${encodeURIComponent(domain)}&type=code`;
    window.open(githubUrl, '_blank');
  };

  const searchInPastebin = () => {
    const pastebinUrl = `https://www.google.com/search?q=site:pastebin.com+${encodeURIComponent(domain)}`;
    window.open(pastebinUrl, '_blank');
  };

  const searchInLinkedIn = () => {
    const linkedinUrl = `https://www.google.com/search?q=site:linkedin.com+${encodeURIComponent(domain)}`;
    window.open(linkedinUrl, '_blank');
  };

  const searchInReddit = () => {
    const redditUrl = `https://www.google.com/search?q=site:reddit.com+${encodeURIComponent(domain)}`;
    window.open(redditUrl, '_blank');
  };

  const checkWaybackMachine = () => {
    const waybackUrl = `https://web.archive.org/web/*/${domain}`;
    window.open(waybackUrl, '_blank');
  };

  const checkCrtSh = () => {
    const crtUrl = `https://crt.sh/?q=${encodeURIComponent(domain)}`;
    window.open(crtUrl, '_blank');
  };

  const checkShodan = () => {
    const shodanUrl = `https://www.shodan.io/search?query=${encodeURIComponent(domain)}`;
    window.open(shodanUrl, '_blank');
  };

  const checkCensys = () => {
    const censysUrl = `https://search.censys.io/search?resource=hosts&sort=RELEVANCE&per_page=25&virtual_hosts=EXCLUDE&q=${encodeURIComponent(domain)}`;
    window.open(censysUrl, '_blank');
  };

  // AI Fonksiyonları
  const generateAISuggestions = async () => {
    if (!domain || selectedCategories.length === 0) {
      toast({
        title: "Eksik Bilgi",
        description: "AI önerileri için domain ve en az bir kategori seçin",
        variant: "destructive"
      });
      return;
    }

    setIsGeneratingAI(true);
    setShowAISuggestions(true);

    try {
      // Gerçek OpenAI API kullanımı
      const { generateAIDorks, generateDomainAnalysis } = await import('@/services/aiService');

      const [suggestions, analysis] = await Promise.all([
        generateAIDorks(domain, selectedCategories, customKeywords),
        generateDomainAnalysis(domain, selectedCategories)
      ]);

      setAiSuggestions(suggestions);
      setAiAnalysis(analysis);

      toast({
        title: "🤖 Akıllı Dork'lar Hazır",
        description: `${suggestions.length} gelişmiş dork akıllı algoritma ile oluşturuldu`,
      });
    } catch (error: any) {
      console.error('OpenAI Error:', error);
      toast({
        title: "AI Hatası",
        description: error.message || "OpenAI servisi şu anda kullanılamıyor",
        variant: "destructive"
      });

      // Fallback olarak simüle edilmiş AI kullan
      const suggestions = generateSmartSuggestions();
      setAiSuggestions(suggestions);
      const analysis = generateLocalDomainAnalysis();
      setAiAnalysis(analysis);

      toast({
        title: "Fallback AI Aktif",
        description: "Yerel AI algoritması kullanılıyor",
      });
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const generateSmartSuggestions = (): string[] => {
    const suggestions: string[] = [];
    const domainParts = domain.split('.');
    const domainName = domainParts[0];

    // Domain bazlı akıllı öneriler
    suggestions.push(
      `site:${domain} intext:"${domainName}" filetype:pdf`,
      `site:${domain} inurl:${domainName} (ext:doc OR ext:docx)`,
      `site:${domain} "${domainName} confidential"`,
      `site:${domain} "${domainName} internal"`,
      `site:${domain} intext:"${domainName} password"`,
      `site:${domain} inurl:${domainName}-backup`,
      `site:${domain} "${domainName} database"`,
      `site:${domain} intext:"${domainName} API key"`,
      `site:${domain} "${domainName} credentials"`,
      `site:${domain} inurl:${domainName}-admin`
    );

    // Seçili kategorilere göre akıllı öneriler
    selectedCategories.forEach(categoryPath => {
      const [mainCategory, subCategory] = categoryPath.split('.');

      if (subCategory === "PDF Dosyaları") {
        suggestions.push(
          `site:${domain} filetype:pdf "${domainName}"`,
          `site:${domain} filetype:pdf "confidential" "${domainName}"`,
          `site:${domain} filetype:pdf intext:"not for distribution"`
        );
      }

      if (subCategory === "Login Pages") {
        suggestions.push(
          `site:${domain} inurl:${domainName}-login`,
          `site:${domain} intitle:"${domainName} login"`,
          `site:${domain} intext:"${domainName} admin panel"`
        );
      }

      if (subCategory === "Database Exposure") {
        suggestions.push(
          `site:${domain} intext:"${domainName}_db"`,
          `site:${domain} inurl:${domainName}-database`,
          `site:${domain} filetype:sql "${domainName}"`
        );
      }
    });

    // Sektör bazlı öneriler
    const industryKeywords = getIndustryKeywords(domain);
    industryKeywords.forEach(keyword => {
      suggestions.push(
        `site:${domain} "${keyword}" filetype:pdf`,
        `site:${domain} intext:"${keyword}" (ext:doc OR ext:xls)`,
        `site:${domain} inurl:${keyword}`
      );
    });

    return [...new Set(suggestions)]; // Duplicate'ları kaldır
  };

  const getIndustryKeywords = (domain: string): string[] => {
    const keywords: string[] = [];

    // Domain'e göre sektör tahmin et
    if (domain.includes('bank') || domain.includes('finance')) {
      keywords.push('financial', 'transaction', 'account', 'balance', 'credit');
    } else if (domain.includes('health') || domain.includes('medical')) {
      keywords.push('patient', 'medical', 'diagnosis', 'treatment', 'health');
    } else if (domain.includes('edu') || domain.includes('school')) {
      keywords.push('student', 'grade', 'course', 'academic', 'education');
    } else if (domain.includes('gov')) {
      keywords.push('citizen', 'public', 'government', 'official', 'policy');
    } else {
      // Genel iş keywords
      keywords.push('employee', 'customer', 'project', 'report', 'meeting');
    }

    return keywords;
  };

  const generateLocalDomainAnalysis = (): string => {
    const domainParts = domain.split('.');
    const tld = domainParts[domainParts.length - 1];
    const domainName = domainParts[0];

    let analysis = `🎯 **${domain} Domain Analizi**\n\n`;

    // TLD analizi
    if (tld === 'com') {
      analysis += "• **Ticari Domain**: Şirket bilgileri, müşteri verileri ve iş belgeleri aranmalı\n";
    } else if (tld === 'org') {
      analysis += "• **Organizasyon Domain**: Kurum belgeleri ve üye bilgileri odaklı arama\n";
    } else if (tld === 'edu') {
      analysis += "• **Eğitim Domain**: Öğrenci bilgileri, akademik belgeler ve araştırma verileri\n";
    } else if (tld === 'gov') {
      analysis += "• **Devlet Domain**: Resmi belgeler, vatandaş bilgileri ve kamu verileri\n";
    }

    // Seçili kategoriler analizi
    analysis += "\n📊 **Seçili Kategoriler Analizi**:\n";
    selectedCategories.forEach(categoryPath => {
      const [, subCategory] = categoryPath.split('.');
      analysis += `• ${subCategory}: Yüksek risk potansiyeli\n`;
    });

    // Öneriler
    analysis += "\n💡 **AI Önerileri**:\n";
    analysis += "• Hassas dosya türlerine odaklanın (PDF, DOC, XLS)\n";
    analysis += "• Yedekleme ve konfigürasyon dosyalarını kontrol edin\n";
    analysis += "• Hata sayfaları ve debug bilgilerini araştırın\n";
    analysis += "• Subdomain'leri keşfetmeyi unutmayın\n";

    return analysis;
  };

  const applyAISuggestion = (suggestion: string) => {
    setGeneratedDorks(prev => {
      if (!prev.includes(suggestion)) {
        return [...prev, suggestion];
      }
      return prev;
    });

    toast({
      title: "AI Önerisi Eklendi",
      description: "Öneri dork listesine eklendi",
    });
  };

  const generateAIKeywords = async () => {
    if (!domain) {
      toast({
        title: "Domain Gerekli",
        description: "AI anahtar kelime önerileri için domain girin",
        variant: "destructive"
      });
      return;
    }

    setIsGeneratingAI(true);

    try {
      // Gerçek OpenAI API kullanımı
      const { generateAIKeywords: getAIKeywords } = await import('@/services/aiService');
      const aiKeywords = await getAIKeywords(domain);

      setCustomKeywords(prev => {
        const existing = prev.split(',').map(k => k.trim()).filter(k => k);
        const newKeywords = aiKeywords.filter(k => !existing.includes(k));
        return [...existing, ...newKeywords].join(', ');
      });

      toast({
        title: "🤖 Akıllı Anahtar Kelimeler",
        description: `${aiKeywords.length} optimize edilmiş kelime eklendi`,
      });
    } catch (error: any) {
      console.error('OpenAI Keywords Error:', error);
      toast({
        title: "AI Hatası",
        description: error.message || "OpenAI anahtar kelime servisi kullanılamıyor",
        variant: "destructive"
      });

      // Fallback olarak yerel algoritma kullan
      const aiKeywords = generateContextualKeywords();
      setCustomKeywords(prev => {
        const existing = prev.split(',').map(k => k.trim()).filter(k => k);
        const newKeywords = aiKeywords.filter(k => !existing.includes(k));
        return [...existing, ...newKeywords].join(', ');
      });

      toast({
        title: "Fallback Keywords",
        description: "Yerel algoritma ile anahtar kelimeler eklendi",
      });
    } finally {
      setIsGeneratingAI(false);
    }
  };

  const generateContextualKeywords = (): string[] => {
    const domainParts = domain.split('.');
    const domainName = domainParts[0];
    const tld = domainParts[domainParts.length - 1];

    const keywords: string[] = [];

    // Domain adı varyasyonları
    keywords.push(
      domainName,
      `${domainName}_`,
      `${domainName}-`,
      `${domainName}db`,
      `${domainName}admin`
    );

    // TLD bazlı keywords
    if (tld === 'com') {
      keywords.push('company', 'corporate', 'business', 'commercial');
    } else if (tld === 'org') {
      keywords.push('organization', 'nonprofit', 'foundation', 'association');
    }

    // Genel güvenlik keywords
    keywords.push('backup', 'temp', 'test', 'dev', 'staging', 'prod');

    return keywords.slice(0, 10); // İlk 10 keyword
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <Card className="border-primary/20">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            DorkGen Pro
          </CardTitle>
          <CardDescription className="text-lg">
            Profesyonel güvenlik keşif aracı - Penetrasyon testçileri ve güvenlik araştırmacıları için
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="generator">Dork Generator</TabsTrigger>
          <TabsTrigger value="ai">🤖 AI Asistan</TabsTrigger>
          <TabsTrigger value="external">Harici Platformlar</TabsTrigger>
          <TabsTrigger value="tools">Araçlar</TabsTrigger>
        </TabsList>

        <TabsContent value="generator" className="space-y-6">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Hedef Konfigürasyonu
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="domain">Hedef Domain</Label>
                <Input
                  id="domain"
                  placeholder="example.com"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="font-mono"
                />
              </div>

              <div className="space-y-4">
                <Label>Dork Kategorileri</Label>
                {Object.entries(DORK_CATEGORIES).map(([mainCategory, subCategories]) => (
                  <Card key={mainCategory} className="p-4">
                    <h3 className="font-semibold mb-3 text-primary">{mainCategory}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {Object.entries(subCategories).map(([subCategory, data]) => {
                        const categoryPath = `${mainCategory}.${subCategory}`;
                        const categoryData = data as any;
                        const IconComponent = categoryData.icon;
                        return (
                          <div key={categoryPath} className="flex items-center space-x-2">
                            <Checkbox
                              id={categoryPath}
                              checked={selectedCategories.includes(categoryPath)}
                              onCheckedChange={() => handleCategoryToggle(categoryPath)}
                            />
                            <Label
                              htmlFor={categoryPath}
                              className="flex items-center gap-2 cursor-pointer text-sm"
                            >
                              <IconComponent className="h-4 w-4" />
                              {subCategory}
                              <Badge variant="secondary" className="text-xs">
                                {categoryData.dorks.length}
                              </Badge>
                            </Label>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                ))}
              </div>

              <div className="space-y-2">
                <Label htmlFor="keywords">Özel Anahtar Kelimeler (virgülle ayırın)</Label>
                <Textarea
                  id="keywords"
                  placeholder="admin, config, backup, password"
                  value={customKeywords}
                  onChange={(e) => setCustomKeywords(e.target.value)}
                  className="resize-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={generateDorks} className="flex-1" size="lg">
                  <Search className="h-4 w-4 mr-2" />
                  Dork'ları Oluştur
                </Button>
                <Button
                  onClick={generateAIKeywords}
                  variant="outline"
                  size="lg"
                  disabled={isGeneratingAI || !domain}
                >
                  {isGeneratingAI ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Brain className="h-4 w-4 mr-2" />
                  )}
                  AI Kelimeler
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {generatedDorks.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Oluşturulan Dork'lar
                  </span>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{generatedDorks.length} dork</Badge>
                    <Button onClick={copyAllDorks} variant="outline" size="sm">
                      <Copy className="h-4 w-4 mr-2" />
                      Tümünü Kopyala
                    </Button>
                    <Button
                      onClick={generateAISuggestions}
                      variant="outline"
                      size="sm"
                      disabled={isGeneratingAI || !domain || selectedCategories.length === 0}
                    >
                      {isGeneratingAI ? (
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      ) : (
                        <Brain className="h-4 w-4 mr-2" />
                      )}
                      AI Önerileri
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {generatedDorks.map((dork, index) => {
                    const isAISuggestion = aiSuggestions.includes(dork);
                    return (
                      <div
                        key={index}
                        className={`flex items-center justify-between p-3 rounded-lg border ${isAISuggestion
                          ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200'
                          : 'bg-muted/50'
                          }`}
                      >
                        <div className="flex items-center gap-2 flex-1">
                          {isAISuggestion && (
                            <Badge variant="secondary" className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs">
                              AI
                            </Badge>
                          )}
                          <code className={`flex-1 text-sm font-mono break-all ${isAISuggestion ? 'text-blue-800' : 'text-primary'
                            }`}>
                            {dork}
                          </code>
                        </div>
                        <div className="flex gap-2 ml-4 flex-shrink-0">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => copyToClipboard(dork)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => openInGoogle(dork)}
                            className="bg-blue-600 hover:bg-blue-700"
                          >
                            Google
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => openInYandex(dork)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Yandex
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => openInBing(dork)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            Bing
                          </Button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="ai" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Akıllı Dork Önerileri
              </CardTitle>
              <CardDescription>
                Gelişmiş algoritma ile akıllı dork önerileri ve domain analizi
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                <Button
                  onClick={generateAISuggestions}
                  disabled={isGeneratingAI || !domain || selectedCategories.length === 0}
                  className="flex-1"
                >
                  {isGeneratingAI ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Sparkles className="h-4 w-4 mr-2" />
                  )}
                  Akıllı Öneriler Oluştur
                </Button>
                <Button
                  onClick={generateAIKeywords}
                  variant="outline"
                  disabled={isGeneratingAI || !domain}
                >
                  {isGeneratingAI ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <Lightbulb className="h-4 w-4 mr-2" />
                  )}
                  AI Anahtar Kelimeler
                </Button>
              </div>

              {!domain && (
                <div className="p-4 border border-yellow-200 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    💡 AI özelliklerini kullanmak için önce bir domain girin
                  </p>
                </div>
              )}

              {domain && selectedCategories.length === 0 && (
                <div className="p-4 border border-blue-200 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    🎯 Daha iyi AI önerileri için en az bir kategori seçin
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* AI Analysis */}
          {aiAnalysis && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Domain Analizi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap text-sm bg-muted p-4 rounded-lg">
                    {aiAnalysis}
                  </pre>
                </div>
              </CardContent>
            </Card>
          )}

          {/* AI Suggestions */}
          {aiSuggestions.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    <Zap className="h-5 w-5" />
                    AI Önerileri
                  </span>
                  <Badge variant="secondary">{aiSuggestions.length} öneri</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {aiSuggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                      <code className="flex-1 text-sm font-mono text-blue-800 break-all">
                        {suggestion}
                      </code>
                      <div className="flex gap-2 ml-4 flex-shrink-0">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => copyToClipboard(suggestion)}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => applyAISuggestion(suggestion)}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                        >
                          Ekle
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => openInGoogle(suggestion)}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Ara
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* AI Tips */}
          <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-800">
                <Brain className="h-5 w-5" />
                Akıllı Algoritma İpuçları
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-blue-700">
                <div className="flex items-start gap-2">
                  <Sparkles className="h-4 w-4 mt-0.5 text-blue-500" />
                  <p>AI, seçtiğiniz kategorilere göre özelleşmiş dork'lar önerir</p>
                </div>
                <div className="flex items-start gap-2">
                  <Lightbulb className="h-4 w-4 mt-0.5 text-blue-500" />
                  <p>Domain yapısı analiz edilerek sektörel anahtar kelimeler üretilir</p>
                </div>
                <div className="flex items-start gap-2">
                  <Target className="h-4 w-4 mt-0.5 text-blue-500" />
                  <p>Akıllı öneriler, domain adı ve TLD'ye göre kişiselleştirilir</p>
                </div>
                <div className="flex items-start gap-2">
                  <Zap className="h-4 w-4 mt-0.5 text-blue-500" />
                  <p>AI önerileri doğrudan dork listesine eklenebilir</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="external" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ExternalLink className="h-5 w-5" />
                Harici Platform Aramaları
              </CardTitle>
              <CardDescription>
                Hedef domain için çeşitli platformlarda arama yapın
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Button
                  onClick={searchInGithub}
                  disabled={!domain}
                  className="flex items-center gap-2 h-12"
                  variant="outline"
                >
                  <Code className="h-5 w-5" />
                  GitHub'da Ara
                </Button>
                <Button
                  onClick={searchInPastebin}
                  disabled={!domain}
                  className="flex items-center gap-2 h-12"
                  variant="outline"
                >
                  <FileText className="h-5 w-5" />
                  Pastebin'de Ara
                </Button>
                <Button
                  onClick={searchInLinkedIn}
                  disabled={!domain}
                  className="flex items-center gap-2 h-12"
                  variant="outline"
                >
                  <Users className="h-5 w-5" />
                  LinkedIn Çalışanları
                </Button>
                <Button
                  onClick={searchInReddit}
                  disabled={!domain}
                  className="flex items-center gap-2 h-12"
                  variant="outline"
                >
                  <MessageSquare className="h-5 w-5" />
                  Reddit'te Ara
                </Button>
                <Button
                  onClick={checkWaybackMachine}
                  disabled={!domain}
                  className="flex items-center gap-2 h-12"
                  variant="outline"
                >
                  <Clock className="h-5 w-5" />
                  Wayback Machine
                </Button>
                <Button
                  onClick={checkCrtSh}
                  disabled={!domain}
                  className="flex items-center gap-2 h-12"
                  variant="outline"
                >
                  <Award className="h-5 w-5" />
                  crt.sh Sertifika
                </Button>
                <Button
                  onClick={checkShodan}
                  disabled={!domain}
                  className="flex items-center gap-2 h-12"
                  variant="outline"
                >
                  <Server className="h-5 w-5" />
                  Shodan
                </Button>
                <Button
                  onClick={checkCensys}
                  disabled={!domain}
                  className="flex items-center gap-2 h-12"
                  variant="outline"
                >
                  <Cpu className="h-5 w-5" />
                  Censys
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="tools" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Ek Araçlar ve Özellikler
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h3 className="font-semibold mb-2">Subdomain Keşfi</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Alt domain'leri keşfetmek için özel dork'lar
                  </p>
                  <div className="space-y-2">
                    <code className="block p-2 bg-muted rounded text-sm">site:*.{domain}</code>
                    <code className="block p-2 bg-muted rounded text-sm">site:*.*.{domain}</code>
                  </div>
                </div>

                <div className="p-4 border rounded-lg">
                  <h3 className="font-semibold mb-2">Özel Dork Şablonları</h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Yaygın kullanılan dork şablonları
                  </p>
                  <div className="space-y-2">
                    <code className="block p-2 bg-muted rounded text-sm">site:{domain} intitle:"index of"</code>
                    <code className="block p-2 bg-muted rounded text-sm">site:{domain} filetype:pdf</code>
                    <code className="block p-2 bg-muted rounded text-sm">site:{domain} inurl:admin</code>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Disclaimer */}
      <Card className="border-destructive/20 bg-destructive/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold text-destructive">⚠️ Etik Kullanım Uyarısı</p>
              <p className="text-sm text-muted-foreground">
                Bu araç yalnızca yetkili penetrasyon testleri ve güvenlik araştırmaları için tasarlanmıştır.
                Yalnızca sahip olduğunuz veya test etme izniniz olan domain'lerde kullanın. Yetkisiz tarama
                yasalara ve hizmet şartlarına aykırı olabilir.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};