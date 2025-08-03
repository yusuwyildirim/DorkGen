// Simulated AI Service - No external API dependencies
const AI_PROVIDER = import.meta.env.VITE_AI_PROVIDER || 'simulated';

export interface AIResponse {
  suggestions: string[];
  analysis: string;
  keywords: string[];
}

// Gelişmiş simulated AI - Akıllı dork oluşturma algoritması
function generateIntelligentDorks(domain: string, categories: string[], customKeywords?: string): string[] {
  const domainParts = domain.split('.');
  const domainName = domainParts[0];
  const tld = domainParts[domainParts.length - 1];
  
  const dorks: string[] = [];
  
  // 1. Temel dosya türü dork'ları
  const fileTypes = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'csv', 'xml'];
  fileTypes.forEach(type => {
    dorks.push(`site:${domain} filetype:${type}`);
    dorks.push(`site:${domain} filetype:${type} "${domainName}"`);
  });
  
  // 2. Güvenlik odaklı dork'lar
  const securityTerms = [
    'confidential', 'internal', 'private', 'restricted', 'secret', 'sensitive',
    'password', 'login', 'admin', 'database', 'backup', 'config', 'log'
  ];
  securityTerms.forEach(term => {
    dorks.push(`site:${domain} intext:"${term}"`);
    dorks.push(`site:${domain} intext:"${domainName} ${term}"`);
  });
  
  // 3. Kategori bazlı özel dork'lar
  categories.forEach(categoryPath => {
    const [, subCategory] = categoryPath.split('.');
    
    if (subCategory?.includes('PDF')) {
      dorks.push(
        `site:${domain} filetype:pdf "confidential"`,
        `site:${domain} filetype:pdf "internal use only"`,
        `site:${domain} filetype:pdf "${domainName} report"`
      );
    }
    
    if (subCategory?.includes('Login')) {
      dorks.push(
        `site:${domain} inurl:login`,
        `site:${domain} inurl:signin`,
        `site:${domain} intitle:"${domainName} login"`,
        `site:${domain} intext:"admin panel"`
      );
    }
    
    if (subCategory?.includes('Database')) {
      dorks.push(
        `site:${domain} inurl:phpmyadmin`,
        `site:${domain} filetype:sql`,
        `site:${domain} intext:"mysql"`,
        `site:${domain} inurl:database`
      );
    }
    
    if (subCategory?.includes('Config')) {
      dorks.push(
        `site:${domain} filetype:env`,
        `site:${domain} filetype:ini`,
        `site:${domain} filetype:conf`,
        `site:${domain} inurl:config`
      );
    }
    
    if (subCategory?.includes('Backup')) {
      dorks.push(
        `site:${domain} filetype:bak`,
        `site:${domain} filetype:backup`,
        `site:${domain} inurl:backup`,
        `site:${domain} filetype:old`
      );
    }
  });
  
  // 4. TLD bazlı özel dork'lar
  if (tld === 'edu') {
    dorks.push(
      `site:${domain} filetype:pdf "student"`,
      `site:${domain} filetype:xls "grade"`,
      `site:${domain} intext:"academic"`
    );
  } else if (tld === 'gov') {
    dorks.push(
      `site:${domain} filetype:pdf "citizen"`,
      `site:${domain} filetype:doc "policy"`,
      `site:${domain} intext:"government"`
    );
  } else if (tld === 'com') {
    dorks.push(
      `site:${domain} filetype:pdf "financial"`,
      `site:${domain} filetype:xls "budget"`,
      `site:${domain} intext:"corporate"`
    );
  }
  
  // 5. Özel anahtar kelimeler
  if (customKeywords) {
    const keywords = customKeywords.split(',').map(k => k.trim()).filter(k => k);
    keywords.forEach(keyword => {
      dorks.push(
        `site:${domain} "${keyword}"`,
        `site:${domain} inurl:${keyword}`,
        `site:${domain} intitle:"${keyword}"`,
        `site:${domain} filetype:pdf "${keyword}"`
      );
    });
  }
  
  // 6. Gelişmiş kombinasyonlar
  dorks.push(
    `site:${domain} intitle:"index of" "parent directory"`,
    `site:${domain} intext:"${domainName}" (ext:doc OR ext:pdf OR ext:xls)`,
    `site:${domain} inurl:wp-admin OR inurl:administrator`,
    `site:${domain} filetype:log "error" OR "warning"`,
    `site:${domain} intext:"password" (filetype:txt OR filetype:log)`,
    `site:${domain} "${domainName}" (intext:confidential OR intext:internal)`
  );
  
  // Duplicate'ları kaldır ve karıştır
  const uniqueDorks = [...new Set(dorks)];
  
  // Rastgele sırala (her seferinde farklı sonuçlar için)
  for (let i = uniqueDorks.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [uniqueDorks[i], uniqueDorks[j]] = [uniqueDorks[j], uniqueDorks[i]];
  }
  
  return uniqueDorks.slice(0, 25); // En fazla 25 dork döndür
}

export const generateAIDorks = async (
  domain: string,
  categories: string[],
  customKeywords?: string
): Promise<string[]> => {
  console.log('🤖 Simulated AI çalışıyor...');
  console.log('🎯 Domain:', domain);
  console.log('📂 Categories:', categories.length);
  
  // Gerçekçi AI gecikmesi simülasyonu
  await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 1000));
  
  const intelligentDorks = generateIntelligentDorks(domain, categories, customKeywords);
  
  console.log('✅ Simulated AI dorks generated:', intelligentDorks.length);
  return intelligentDorks;
};

export const generateDomainAnalysis = async (
  domain: string,
  categories: string[]
): Promise<string> => {
  console.log('🔍 Domain analizi yapılıyor...');
  
  // Gerçekçi analiz gecikmesi
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 500));
  
  const domainParts = domain.split('.');
  const tld = domainParts[domainParts.length - 1];
  const domainName = domainParts[0];
  
  let analysis = `🎯 **${domain} Akıllı Domain Analizi**\n\n`;
  
  // TLD bazlı analiz
  switch (tld) {
    case 'com':
      analysis += "• **Ticari Domain**: Şirket bilgileri, müşteri verileri, finansal belgeler ve iş süreçleri aranmalı\n";
      analysis += "• **Risk Seviyesi**: Yüksek - Hassas ticari bilgiler içerebilir\n";
      break;
    case 'org':
      analysis += "• **Organizasyon Domain**: Kurum belgeleri, üye bilgileri ve operasyonel veriler odaklı\n";
      analysis += "• **Risk Seviyesi**: Orta - Kurumsal bilgiler ve üye verileri\n";
      break;
    case 'edu':
      analysis += "• **Eğitim Domain**: Öğrenci bilgileri, akademik belgeler, araştırma verileri\n";
      analysis += "• **Risk Seviyesi**: Yüksek - FERPA korumalı eğitim kayıtları\n";
      break;
    case 'gov':
      analysis += "• **Devlet Domain**: Resmi belgeler, vatandaş bilgileri, kamu verileri\n";
      analysis += "• **Risk Seviyesi**: Kritik - Devlet sırları ve vatandaş bilgileri\n";
      break;
    default:
      analysis += `• **${tld.toUpperCase()} Domain**: Özel domain uzantısı, dikkatli analiz gerekli\n`;
  }
  
  // Domain adı analizi
  analysis += `\n🔍 **Domain Adı Analizi**: "${domainName}"\n`;
  if (domainName.length < 5) {
    analysis += "• Kısa domain adı - Büyük şirket veya marka olabilir\n";
  } else if (domainName.includes('-')) {
    analysis += "• Tire içeren domain - Alt kuruluş veya özel proje olabilir\n";
  }
  
  // Kategori analizi
  analysis += "\n📊 **Seçili Kategoriler Risk Analizi**:\n";
  categories.forEach(categoryPath => {
    const [, subCategory] = categoryPath.split('.');
    switch (subCategory) {
      case 'PDF Dosyaları':
        analysis += "• PDF Dosyaları: Yüksek risk - Gizli belgeler ve raporlar\n";
        break;
      case 'Login Pages':
        analysis += "• Login Sayfaları: Kritik risk - Kimlik doğrulama zafiyetleri\n";
        break;
      case 'Database Exposure':
        analysis += "• Veritabanı Erişimi: Kritik risk - Veri sızıntısı potansiyeli\n";
        break;
      case 'Directory Listing':
        analysis += "• Dizin Listeleme: Orta risk - Dosya yapısı ifşası\n";
        break;
      default:
        analysis += `• ${subCategory}: Değerlendirilmesi gereken risk alanı\n`;
    }
  });
  
  // Akıllı öneriler
  analysis += "\n💡 **Akıllı Tarama Önerileri**:\n";
  analysis += `• "${domainName}" anahtar kelimesi ile özel aramalar yapın\n`;
  analysis += "• Hassas dosya türlerine öncelik verin (PDF, DOC, XLS)\n";
  analysis += "• Yedekleme ve konfigürasyon dosyalarını kontrol edin\n";
  analysis += "• Hata sayfaları ve debug bilgilerini araştırın\n";
  analysis += "• Subdomain keşfi için wildcard aramalar yapın\n";
  
  // Güvenlik uyarıları
  analysis += "\n⚠️ **Güvenlik Uyarıları**:\n";
  analysis += "• Sadece yetkili olduğunuz sistemlerde test yapın\n";
  analysis += "• Bulunan zafiyetleri sorumlu şekilde bildirin\n";
  analysis += "• Yasal sınırlar içinde kalın\n";
  
  console.log('✅ Domain analizi tamamlandı');
  return analysis;
};

export const generateAIKeywords = async (domain: string): Promise<string[]> => {
  console.log('🔤 Akıllı anahtar kelimeler oluşturuluyor...');
  
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
  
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
    `${domainName}admin`,
    `${domainName}backup`,
    `${domainName}test`,
    `${domainName}dev`,
    `${domainName}staging`,
    `${domainName}prod`
  );
  
  // TLD bazlı keywords
  switch (tld) {
    case 'com':
      keywords.push('company', 'corporate', 'business', 'commercial', 'enterprise');
      break;
    case 'org':
      keywords.push('organization', 'nonprofit', 'foundation', 'association', 'charity');
      break;
    case 'edu':
      keywords.push('student', 'academic', 'university', 'college', 'research');
      break;
    case 'gov':
      keywords.push('government', 'public', 'citizen', 'official', 'policy');
      break;
  }
  
  // Genel güvenlik keywords
  keywords.push(
    'admin', 'administrator', 'root', 'user', 'login', 'password',
    'config', 'configuration', 'settings', 'setup',
    'backup', 'archive', 'temp', 'temporary', 'cache',
    'log', 'logs', 'error', 'debug', 'trace',
    'database', 'db', 'sql', 'mysql', 'postgres',
    'api', 'service', 'endpoint', 'webhook',
    'secret', 'key', 'token', 'credential'
  );
  
  // Duplicate'ları kaldır ve karıştır
  const uniqueKeywords = [...new Set(keywords)];
  
  // Rastgele sırala
  for (let i = uniqueKeywords.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [uniqueKeywords[i], uniqueKeywords[j]] = [uniqueKeywords[j], uniqueKeywords[i]];
  }
  
  console.log('✅ Akıllı keywords oluşturuldu:', uniqueKeywords.length);
  return uniqueKeywords.slice(0, 20);
};

// Sistem durumu kontrolü
export const checkAPIHealth = async (): Promise<boolean> => {
  // Simulated AI her zaman çalışır durumda
  return true;
};

// Simulated AI istatistikleri
export const getAIStats = () => {
  return {
    provider: 'Simulated AI',
    model: 'Advanced Algorithm v2.0',
    status: 'Active',
    features: [
      'Intelligent Dork Generation',
      'Domain Analysis',
      'Smart Keywords',
      'Category-based Optimization',
      'TLD-specific Suggestions'
    ]
  };
};