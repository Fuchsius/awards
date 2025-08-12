import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedCounter from "@/components/AnimatedCounter";
import { Target, Eye, Users, Award, Calendar, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();


  const milestones = [
    { year: "1999", title: t("about.journey.milestones.0.title"), description: t("about.journey.milestones.0.description") },
    { year: "2005", title: t("about.journey.milestones.1.title"), description: t("about.journey.milestones.1.description") },
    { year: "2010", title: t("about.journey.milestones.2.title"), description: t("about.journey.milestones.2.description") },
    { year: "2015", title: t("about.journey.milestones.3.title"), description: t("about.journey.milestones.3.description") },
    { year: "2020", title: t("about.journey.milestones.4.title"), description: t("about.journey.milestones.4.description") },
    { year: "2024", title: t("about.journey.milestones.5.title"), description: t("about.journey.milestones.5.description") },
  ];

 const committee = [
    { name: "Dr. Kumara Silva", role: "Chairman", experience: "20+ years in education" },
    { name: "Ms. Priya Fernando", role: "Director", experience: "Business excellence expert" },
    { name: "Prof. Ravi Perera", role: "Advisory Board", experience: "Arts & culture specialist" },
    { name: "Mr. Sunil Jayawardena", role: "Operations Head", experience: "Event management expert" },
  ];

  const eligibilityCriteria = [
    t("about.guidelines.eligibility.0"),
    t("about.guidelines.eligibility.1"),
    t("about.guidelines.eligibility.2"),
    t("about.guidelines.eligibility.3"),
    t("about.guidelines.eligibility.4"),
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background via-card to-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="font-serif text-5xl font-bold text-gold mb-6">
                {t("about.hero.title")}
              </h1>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                {t("about.hero.p1")}
              </p>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                {t("about.hero.p2")}
              </p>

              <div className="grid grid-cols-2 gap-6">
                <AnimatedCounter end={25} label={t("about.hero.counter1_label")} />
                <AnimatedCounter end={500} label={t("about.hero.counter2_label")} />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <img
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600"
                alt={t("about.hero.image_alt")}
                className="rounded-2xl shadow-2xl w-full"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-gold mb-4">
              {t("about.mission_vision.title")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Card className="bg-background border-gold/20 h-full">
                <CardContent className="p-8 text-center">
                  <Target className="w-16 h-16 text-gold mx-auto mb-6" />
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                    {t("about.mission_vision.mission.title")}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("about.mission_vision.mission.description")}
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="bg-background border-gold/20 h-full">
                <CardContent className="p-8 text-center">
                  <Eye className="w-16 h-16 text-gold mx-auto mb-6" />
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
                    {t("about.mission_vision.vision.title")}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("about.mission_vision.vision.description")}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-gold mb-4">
              {t("about.journey.title")}
            </h2>
            <p className="text-muted-foreground text-xl">
              {t("about.journey.subtitle")}
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gold/30"></div>

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gold rounded-full border-4 border-background z-10"></div>

                {/* Content */}
                <div className={`w-1/2 ${index % 2 === 0 ? "pr-8" : "pl-8"}`}>
                  <Card className="bg-card border-gold/20">
                    <CardContent className="p-6">
                      <div className="flex items-center mb-3">
                        <Calendar className="w-5 h-5 text-gold mr-2" />
                        <span className="text-gold font-bold text-lg">
                          {milestone.year}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                        {milestone.title}
                      </h3>
                      <p className="text-muted-foreground">
                        {milestone.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Committee */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-gold mb-4">
              {t("about.committee.title")}
            </h2>
            <p className="text-muted-foreground text-xl">
              {t("about.committee.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {committee.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <Card className="bg-background border-gold/20 hover:border-gold/50 transition-all">
                  <CardContent className="p-6 text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-gold to-yellow-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="text-background text-2xl" />
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                      {member.name}
                    </h3>
                    <p className="text-gold font-semibold mb-2">{member.role}</p>
                    <p className="text-muted-foreground text-sm">
                      {member.experience}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guidelines & FAQ */}
      <section id="guidelines" className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="font-serif text-4xl font-bold text-gold mb-4">
              {t("about.guidelines.title")}
            </h2>
            <p className="text-muted-foreground text-xl">
              {t("about.guidelines.subtitle")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <Card className="bg-card border-gold/20">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                    {t("about.guidelines.eligibility_title")}
                  </h3>
                  <div className="space-y-4">
                    {eligibilityCriteria.map((criteria, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle className="w-5 h-5 text-gold mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-muted-foreground">{criteria}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <Card className="bg-card border-gold/20">
                <CardContent className="p-8">
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-6">
                    {t("about.guidelines.deadlines_title")}
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center mb-2">
                        <Calendar className="w-5 h-5 text-gold mr-2" />
                        <span className="text-gold font-semibold">{t("about.guidelines.deadlines.0.date")}</span>
                      </div>
                      <p className="text-muted-foreground">{t("about.guidelines.deadlines.0.description")}</p>
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <Calendar className="w-5 h-5 text-gold mr-2" />
                        <span className="text-gold font-semibold">{t("about.guidelines.deadlines.1.date")}</span>
                      </div>
                      <p className="text-muted-foreground">{t("about.guidelines.deadlines.1.description")}</p>
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <Calendar className="w-5 h-5 text-gold mr-2" />
                        <span className="text-gold font-semibold">{t("about.guidelines.deadlines.2.date")}</span>
                      </div>
                      <p className="text-muted-foreground">{t("about.guidelines.deadlines.2.description")}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
