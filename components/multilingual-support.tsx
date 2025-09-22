'use client'

import { useState, createContext, useContext } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Globe, ChevronDown } from 'lucide-react'

interface Language {
  code: string
  name: string
  nativeName: string
  flag: string
}

interface TranslationContent {
  [key: string]: {
    [key: string]: string
  }
}

const languages: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bho', name: 'Bhojpuri', nativeName: 'भोजपुरी', flag: '🏛️' },
  { code: 'mai', name: 'Maithili', nativeName: 'मैथिली', flag: '📜' }
]

const translations: TranslationContent = {
  en: {
    welcome: 'Welcome to Bihar Heritage Explorer',
    discover: 'Discover the Rich History and Culture of Bihar',
    explore: 'Explore Heritage Sites',
    virtualTour: 'Take Virtual Tour',
    learnMore: 'Learn More',
    about: 'About Bihar',
    history: 'History',
    culture: 'Culture',
    heritageSites: 'Heritage Sites',
    personalities: 'Personalities',
    education: 'Education',
    mahabodhiTitle: 'Mahabodhi Temple Complex',
    mahabodhiDesc: 'The sacred site where Gautama Buddha attained enlightenment',
    nalandaTitle: 'Nalanda Mahavihara',
    nalandaDesc: 'Remains of the world\'s oldest university',
    chhathTitle: 'Chhath Puja',
    chhathDesc: 'Bihar\'s most distinctive festival dedicated to the Sun God'
  },
  hi: {
    welcome: 'बिहार हेरिटेज एक्सप्लोरर में आपका स्वागत है',
    discover: 'बिहार के समृद्ध इतिहास और संस्कृति की खोज करें',
    explore: 'धरोहर स्थलों का अन्वेषण करें',
    virtualTour: 'वर्चुअल टूर लें',
    learnMore: 'और जानें',
    about: 'बिहार के बारे में',
    history: 'इतिहास',
    culture: 'संस्कृति',
    heritageSites: 'धरोहर स्थल',
    personalities: 'व्यक्तित्व',
    education: 'शिक्षा',
    mahabodhiTitle: 'महाबोधि मंदिर परिसर',
    mahabodhiDesc: 'पवित्र स्थल जहाँ गौतम बुद्ध को ज्ञान प्राप्त हुआ',
    nalandaTitle: 'नालंदा महाविहार',
    nalandaDesc: 'विश्व की सबसे पुरानी विश्वविद्यालय के अवशेष',
    chhathTitle: 'छठ पूजा',
    chhathDesc: 'सूर्य देव को समर्पित बिहार का सबसे विशिष्ट त्योहार'
  },
  bho: {
    welcome: 'बिहार हेरिटेज एक्सप्लोरर में स्वागत बा',
    discover: 'बिहार के समृद्ध इतिहास अउर संस्कृति के खोज करीं',
    explore: 'धरोहर स्थल देखीं',
    virtualTour: 'वर्चुअल टूर लीं',
    learnMore: 'अउर जानीं',
    about: 'बिहार के बारे में',
    history: 'इतिहास',
    culture: 'संस्कृति',
    heritageSites: 'धरोहर स्थल',
    personalities: 'व्यक्तित्व',
    education: 'शिक्षा',
    mahabodhiTitle: 'महाबोधि मंदिर परिसर',
    mahabodhiDesc: 'पावन जगह जहाँ गौतम बुद्ध के ज्ञान भेटल',
    nalandaTitle: 'नालंदा महाविहार',
    nalandaDesc: 'दुनिया के सबसे पुराना विश्वविद्यालय के अवशेष',
    chhathTitle: 'छठ पूजा',
    chhathDesc: 'सूरुज देवता के समर्पित बिहार के सबसे खास त्योहार'
  },
  mai: {
    welcome: 'बिहार हेरिटेज एक्सप्लोरर मे स्वागत अछि',
    discover: 'बिहारक समृद्ध इतिहास आ संस्कृतिक खोज करू',
    explore: 'धरोहर स्थलक अन्वेषण करू',
    virtualTour: 'वर्चुअल टूर लिअ',
    learnMore: 'आओर जानू',
    about: 'बिहारक बारे मे',
    history: 'इतिहास',
    culture: 'संस्कृति',
    heritageSites: 'धरोहर स्थल',
    personalities: 'व्यक्तित्व',
    education: 'शिक्षा',
    mahabodhiTitle: 'महाबोधि मंदिर परिसर',
    mahabodhiDesc: 'पावन स्थान जतय गौतम बुद्ध के ज्ञान भेटल छलनि',
    nalandaTitle: 'नालंदा महाविहार',
    nalandaDesc: 'विश्वक सभसँ पुरान विश्वविद्यालयक अवशेष',
    chhathTitle: 'छठि पूजा',
    chhathDesc: 'सूर्य देवता के समर्पित बिहारक सभसँ विशिष्ट पर्व'
  }
}

const LanguageContext = createContext<{
  currentLanguage: string
  setLanguage: (lang: string) => void
  t: (key: string) => string
}>({
  currentLanguage: 'en',
  setLanguage: () => {},
  t: (key: string) => key
})

export const useLanguage = () => useContext(LanguageContext)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState('en')

  const setLanguage = (lang: string) => {
    setCurrentLanguage(lang)
    localStorage.setItem('preferred-language', lang)
  }

  const t = (key: string): string => {
    return translations[currentLanguage]?.[key] || translations['en'][key] || key
  }

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function LanguageSelector() {
  const { currentLanguage, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const currentLang = languages.find(lang => lang.code === currentLanguage) || languages[0]

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2"
      >
        <Globe className="w-4 h-4" />
        <span>{currentLang.flag}</span>
        <span className="hidden sm:inline">{currentLang.name}</span>
        <ChevronDown className="w-4 h-4" />
      </Button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full right-0 mt-2 z-50"
        >
          <Card className="border-0 shadow-lg min-w-48">
            <CardContent className="p-2">
              {languages.map((language) => (
                <motion.button
                  key={language.code}
                  whileHover={{ backgroundColor: 'rgba(193, 153, 102, 0.1)' }}
                  onClick={() => {
                    setLanguage(language.code)
                    setIsOpen(false)
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center space-x-3 ${
                    currentLanguage === language.code 
                      ? 'bg-heritage-100 text-heritage-800' 
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <span className="text-lg">{language.flag}</span>
                  <div>
                    <div className="font-medium">{language.name}</div>
                    <div className="text-sm text-gray-500">{language.nativeName}</div>
                  </div>
                </motion.button>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}

export function MultilingualDemo() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-6">
            <Globe className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-4xl font-bold text-gray-900 font-playfair mb-4">
            Multilingual Support
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience Bihar's heritage in your preferred language including Hindi, Bhojpuri, and Maithili
          </p>
        </motion.div>

        {/* Demo Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-0 shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4 font-playfair">
                {t('welcome')}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t('discover')}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-heritage-50 rounded-lg">
                  <span className="font-medium">{t('mahabodhiTitle')}</span>
                </div>
                <p className="text-sm text-gray-600 px-3">
                  {t('mahabodhiDesc')}
                </p>
                
                <div className="flex items-center justify-between p-3 bg-heritage-50 rounded-lg">
                  <span className="font-medium">{t('nalandaTitle')}</span>
                </div>
                <p className="text-sm text-gray-600 px-3">
                  {t('nalandaDesc')}
                </p>
                
                <div className="flex items-center justify-between p-3 bg-heritage-50 rounded-lg">
                  <span className="font-medium">{t('chhathTitle')}</span>
                </div>
                <p className="text-sm text-gray-600 px-3">
                  {t('chhathDesc')}
                </p>
              </div>

              <div className="mt-6 flex space-x-4">
                <Button variant="heritage">
                  {t('explore')}
                </Button>
                <Button variant="outline">
                  {t('virtualTour')}
                </Button>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Available Languages</h4>
                <div className="space-y-3">
                  {languages.map((language) => (
                    <div key={language.code} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{language.flag}</span>
                        <div>
                          <div className="font-medium">{language.name}</div>
                          <div className="text-sm text-gray-500">{language.nativeName}</div>
                        </div>
                      </div>
                      <LanguageSelector />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Features</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3" />
                    Complete website translation
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3" />
                    Regional language support
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3" />
                    Audio content in multiple languages
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3" />
                    Cultural context preservation
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-3" />
                    Right-to-left text support
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Navigation Menu</h4>
                <nav className="space-y-2">
                  {['about', 'history', 'culture', 'heritageSites', 'personalities', 'education'].map((key) => (
                    <a
                      key={key}
                      href="#"
                      className="block px-3 py-2 text-gray-700 hover:text-heritage-600 hover:bg-heritage-50 rounded-lg transition-colors"
                    >
                      {t(key)}
                    </a>
                  ))}
                </nav>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}