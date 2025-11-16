import { getProfile, getSkills, getFaqs } from '@/data/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { User, BrainCircuit, Code, Heart, Shield, GitBranch, CheckCircle, Lightbulb, Rocket, BookOpen } from 'lucide-react';
import { Seo } from '@/components/Seo';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useTranslation } from 'react-i18next';
const InfoCard = ({ title, icon, content }: { title: string; icon: React.ReactNode; content: string | string[] }) => (
  <Card className="h-full">
    <CardHeader>
      <CardTitle className="flex items-center gap-3 text-xl font-display">
        {icon}
        {title}
      </CardTitle>
    </CardHeader>
    <CardContent>
      {Array.isArray(content) ? (
        <ul className="space-y-2 list-disc list-inside text-muted-foreground">
          {content.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      ) : (
        <p className="text-muted-foreground leading-relaxed">{content}</p>
      )}
    </CardContent>
  </Card>
);
export function AboutPage() {
  const { t, i18n } = useTranslation();
  const profile = getProfile(t);
  const skills = getSkills(t);
  const faqs = getFaqs(t);
  const aboutPageSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": `${t('about.title')} | ${profile.name}`,
    "description": t('about.description'),
    "mainEntity": {
      "@type": "Person",
      "name": profile.name,
      "jobTitle": profile.profession,
      "description": profile.bio,
      "url": "https://artisan-ai-blog.pages.dev/about"
    }
  };
  return (
    <>
      <Seo
        title={`${t('about.title')} | ${profile.name}`}
        description={t('about.description')}
        schema={aboutPageSchema}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 md:py-24 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground">
              {t('about.title')}
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('about.description')}
            </p>
          </motion.div>
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <InfoCard title={t('about.professionalIdentity')} icon={<User className="h-6 w-6 text-brand-accent-secondary" />} content={profile.professionalIdentity} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <InfoCard title={t('about.analyticalStrengths')} icon={<BrainCircuit className="h-6 w-6 text-brand-accent-secondary" />} content={profile.analyticalStrengths} />
            </motion.div>
          </div>
          <div className="mt-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">{t('about.toolkitTitle')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {skills.map((skillCategory, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  <Card className="h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-xl font-display">
                        {index < 2 ? <Code className="h-6 w-6 text-brand-accent-secondary" /> : index < 4 ? <GitBranch className="h-6 w-6 text-brand-accent-secondary" /> : index < 6 ? <BrainCircuit className="h-6 w-6 text-brand-accent-secondary" /> : <Shield className="h-6 w-6 text-brand-accent-secondary" />}
                        {skillCategory.category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">{skillCategory.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {skillCategory.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-sm">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <InfoCard title={t('about.technicalInterests')} icon={<Lightbulb className="h-6 w-6 text-brand-accent-secondary" />} content={profile.technicalInterests} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <InfoCard title={t('about.academicInterests')} icon={<BookOpen className="h-6 w-6 text-brand-accent-secondary" />} content={profile.academicInterests} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <InfoCard title={t('about.personalQualities')} icon={<Heart className="h-6 w-6 text-brand-accent-secondary" />} content={profile.personalQualities} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <InfoCard title={t('about.valuesMindset')} icon={<CheckCircle className="h-6 w-6 text-brand-accent-secondary" />} content={profile.valuesMindset} />
            </motion.div>
          </div>
          <div className="mt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <InfoCard title={t('about.futureVision')} icon={<Rocket className="h-6 w-6 text-brand-accent-secondary" />} content={profile.futureVision} />
            </motion.div>
          </div>
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
              {t('about.faqTitle')}
            </h2>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="w-full" dir={i18n.dir()}>
                {faqs.map((faq, index) => (
                  <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-lg text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </motion.section>
        </div>
      </div>
    </>
  );
}