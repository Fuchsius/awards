import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import PartnerSlider from "@/components/PartnerSlider";
import AnimatedCounter from "@/components/AnimatedCounter";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  RiTrophyLine,
  RiStarLine,
  RiHeartLine,
  RiArrowRightLine,
  RiSparklingLine,
  RiBriefcaseLine,
  RiLeafLine,
  RiPaletteLine,
  RiGraduationCapLine,
  RiMedalLine,
  RiArrowDownLine,
} from "react-icons/ri";
import { BiChevronDown } from "react-icons/bi";
import { FaCrown } from "react-icons/fa";

export default function Home() {
  const { t } = useLanguage();

  const awardCategories = [
    {
      icon: RiBriefcaseLine,
      title: t("awards.business.title"),
      description: t("awards.business.description"),
    },
    {
      icon: RiLeafLine,
      title: t("awards.sustainable.title"),
      description: t("awards.sustainable.description"),
    },
    {
      icon: RiPaletteLine,
      title: t("awards.arts.title"),
      description: t("awards.arts.description"),
    },
    {
      icon: RiGraduationCapLine,
      title: t("awards.education.title"),
      description: t("awards.education.description"),
    },
    {
      icon: RiHeartLine,
      title: t("awards.community.title"),
      description: t("awards.community.description"),
    },
    {
      icon: RiMedalLine,
      title: t("awards.sports.title"),
      description: t("awards.sports.description"),
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 hero-gradient" />
        
        {/* Lion Silhouette Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full flex items-center justify-center">
            {/* <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 200, repeat: Infinity, ease: "linear" }}
              className="text-9xl text-gold opacity-20"
            >
               <FaCrown /> 
            </motion.div> */}
            <img src="/assets/hero-lion-bg.jpg" className="w-full h-full object-cover
" alt="" />
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10 mt-20">
          <div className="text-center">
            {/* Main Content */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.h1
                className="font-serif text-6xl md:text-8xl font-bold text-gold mb-6"
                animate={{ 
                  textShadow: [
                    "0 0 20px rgba(255, 215, 0, 0.3)",
                    "0 0 30px rgba(255, 215, 0, 0.6)",
                    "0 0 20px rgba(255, 215, 0, 0.3)"
                  ] 
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {t('hero.title')}
              </motion.h1>
              <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-8">
                {t('hero.subtitle')}
              </h2>
              <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
                {t('hero.description')}
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            >
              <Link href="/register">
                <Button 
                  size="lg"
                  className="bg-gold text-background hover:bg-yellow-400 font-bold text-lg px-10 py-4 animate-glow flex items-center space-x-2"
                >
                  <RiSparklingLine className="text-xl" />
                  <span>{t('hero.cta.nominate')}</span>
                </Button>
              </Link>
              <Link href="/about">
                <Button 
                  variant="outline"
                  size="lg"
                  className="border-gold text-gold hover:bg-gold hover:text-background font-bold text-lg px-10 py-4"
                >
                  {t('hero.cta.learn')}
                </Button>
              </Link>
            </motion.div>

            {/* Trophy Images */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-12"
            >
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <BiChevronDown className="text-gold text-2xl" />
        </motion.div>
      </section>

      {/* Trophy Showcase Section */}
      <section className="py-20 bg-gradient-to-br from-card via-background to-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-5xl font-bold text-gold mb-6">
              {t('showcase.title')}
            </h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              {t('showcase.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Adult Award Details */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-8"
            >
              <div className="text-center lg:text-left">
                <h3 className="font-serif text-3xl font-bold text-gold mb-4">{t('adult.title')}</h3>
                <p className="text-muted-foreground text-lg mb-6">
                  {t('adult.description')}
                </p>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                    {t('adult.features.0')}
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                    {t('adult.features.1')}
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                    {t('adult.features.2')}
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-gold rounded-full mr-3"></div>
                    {t('adult.features.3')}
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/register?type=adult">
                    <Button className="bg-gold text-background hover:bg-yellow-400 font-bold px-8 py-3 flex items-center space-x-2">
                      <RiTrophyLine />
                      <span>{t('adult.cta')}</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>

            {/* Child Award Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="space-y-8"
            >
              <div className="text-center lg:text-left">
                <h3 className="font-serif text-3xl font-bold text-deep-red mb-4">{t('child.title')}</h3>
                <p className="text-muted-foreground text-lg mb-6">
                  {t('child.description')}
                </p>
                <ul className="space-y-3 text-foreground">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-deep-red rounded-full mr-3"></div>
                    {t('child.features.0')}
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-deep-red rounded-full mr-3"></div>
                    {t('child.features.1')}
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-deep-red rounded-full mr-3"></div>
                    {t('child.features.2')}
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-deep-red rounded-full mr-3"></div>
                    {t('child.features.3')}
                  </li>
                </ul>
                <div className="mt-8">
                  <Link href="/register?type=child">
                    <Button className="bg-deep-red text-background hover:bg-red-600 font-bold px-8 py-3 flex items-center space-x-2">
                      <RiStarLine />
                      <span>{t('child.cta')}</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners Slider */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <PartnerSlider />
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-r from-background to-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-gold mb-4">
              {t('stats.title')}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {t('stats.subtitle')}
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <AnimatedCounter 
              end={500} 
              label={t('stats.winners')} 
              icon="crown"
              suffix="+"
              duration={2.5}
            />
            <AnimatedCounter 
              end={12} 
              label={t('stats.categories')} 
              icon="award"
              duration={1.8}
            />
            <AnimatedCounter 
              end={25} 
              label={t('stats.years')} 
              icon="time"
              suffix="+"
              duration={2.2}
            />
            <AnimatedCounter 
              end={1000} 
              label={t('stats.nominations')} 
              icon="users"
              suffix="+"
              duration={3}
            />
          </div>
        </div>
      </section>

      {/* Award Categories Section */}
      <section id="awards" className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-5xl font-bold text-gold mb-6">
              {t('categories.title')}
            </h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto">
              {t('categories.subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {awardCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group"
              >
                <Card className="bg-background border-gold/20 hover:border-gold/50 transition-all duration-300 glowing-border">
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <category.icon className="text-background text-2xl" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      {category.description}
                    </p>
                    {/* <button className="text-gold hover:text-yellow-400 font-semibold transition-colors group-hover:translate-x-2 transform duration-300">
                      {t('awards.learnMore')} <RiArrowRightLine className="inline ml-2 text-sm" />
                    </button> */}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Winners Showcase */}
      <section className="py-20 bg-gradient-to-br from-background via-card to-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-5xl font-bold text-gold mb-6">
              {t('winners_showcase_title')}
            </h2>
            <p className="text-muted-foreground text-xl">
              {t('winners_showcase_subtitle')}
            </p>
          </motion.div>

          {/* Adult Winners */}
          <div className="mb-16">
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-serif text-3xl font-bold text-foreground mb-8 text-center"
            >
              {t('adult_excellence_title')}
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
                  title: t("business_leaders_title"),
                  subtitle: t("business_leaders_subtitle")
                },
                {
                  image: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
                  title: t("community_leaders_title"), 
                  subtitle: t("community_leaders_subtitle")
                },
                {
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
                  title: t("educators_title"),
                  subtitle: t("educators_subtitle")
                }
              ].map((winner, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative overflow-hidden rounded-2xl group cursor-pointer"
                >
                  <img 
                    src={winner.image} 
                    alt={winner.title}
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
                    <div className="p-6">
                      <h4 className="font-serif text-xl font-bold text-gold mb-2">
                        {winner.title}
                      </h4>
                      <p className="text-muted-foreground">{winner.subtitle}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Child Winners */}
          <div>
            <motion.h3
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="font-serif text-3xl font-bold text-foreground mb-8 text-center"
            >
              {t('young_achievers_title')}
            </motion.h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
                  title: t("sports_stars_title"),
                  subtitle: t("sports_stars_subtitle")
                },
                {
                  image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
                  title: t("young_artists_title"),
                  subtitle: t("young_artists_subtitle")
                },
                {
                  image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
                  title: t("young_scholars_title"),
                  subtitle: t("young_scholars_subtitle")
                },
                {
                  image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=500",
                  title: t("young_leaders_title"),
                  subtitle: t("young_leaders_subtitle")
                }
              ].map((winner, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative overflow-hidden rounded-2xl group cursor-pointer"
                >
                  <img 
                    src={winner.image} 
                    alt={winner.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
                    <div className="p-4">
                      <h4 className="font-serif text-lg font-bold text-gold mb-1">
                        {winner.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">{winner.subtitle}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Registration CTA */}
      <section className="py-20 bg-gradient-to-r from-gold/10 via-deep-red/10 to-gold/10">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="font-serif text-5xl font-bold text-gold mb-6">
              {t('registration_cta_title')}
            </h2>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto mb-8">
              {t('registration_cta_subtitle')}
            </p>
            <Link href="/register">
              <Button size="lg" className="bg-gold text-background hover:bg-yellow-400 font-bold text-lg px-10 py-4 animate-glow">
                {t('registration_cta_button')}
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
