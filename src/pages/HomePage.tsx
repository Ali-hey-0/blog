import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code, BrainCircuit, GitBranch, Shield, Server, Smartphone, Database, Layers } from 'lucide-react';
import { getProfile, getSkills, getBlogPosts } from '@/data/content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HeroIllustration } from '@/components/Illustrations';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Seo } from '@/components/Seo';
import { AspectRatio } from '@/components/ui/aspect-ratio';
import { formatDate } from '@/lib/utils';
import { useTranslation } from 'react-i18next';
const iconMap: { [key: string]: React.ReactNode } = {
  "Frontend Development": <Smartphone className="h-6 w-6" />,
  "Backend & Full-Stack": <Server className="h-6 w-6" />,
  "Next.js": <Layers className="h-6 w-6" />,
  "Version Control": <GitBranch className="h-6 w-6" />,
  "Machine Learning & Deep Learning": <BrainCircuit className="h-6 w-6" />,
  "ML/DL Experience Highlights": <Database className="h-6 w-6" />,
  "Cybersecurity": <Shield className="h-6 w-6" />,
  "توسعه ف��انت‌اند": <Smartphone className="h-6 w-6" />,
  "بک‌اند و فول-استک": <Server className="h-6 w-6" />,
  "کنترل نسخه": <GitBranch className="h-6 w-6" />,
  "یادگیری ماشین و یادگیری عمیق": <BrainCircuit className="h-6 w-6" />,
  "نکات برجسته تجربه ML/DL": <Database className="h-6 w-6" />,
  "امنیت سایبری": <Shield className="h-6 w-6" />,
};
export function HomePage() {
  const { t, i18n } = useTranslation();
  const profile = getProfile(t);
  const skills = getSkills(t);
  const blogPosts = getBlogPosts(t);
  const homePageSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://artisan-ai-blog.pages.dev/",
    "name": `Artisan AI: ${profile.name}'s Personal Blog & Portfolio`,
    "author": {
      "@type": "Person",
      "name": profile.name,
      "url": "https://artisan-ai-blog.pages.dev/about",
      "jobTitle": profile.profession,
      "sameAs": [
        profile.social.github,
        profile.social.telegram
      ]
    },
    "description": profile.bio,
  };
  const featuredPost = blogPosts.find(p => p.featured);
  const otherPosts = blogPosts.filter(p => !p.featured).slice(0, 2);
  return (
    <>
      <Seo
        title={`${profile.name} | ${profile.profession}`}
        description={profile.bio}
        schema={homePageSchema}
      />
      <div className="animate-fade-in">
        {/* Hero Section */}
        <section className="py-24 md:py-32 lg:py-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-center lg:text-left">
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-4xl sm:text-5xl md:text-7xl font-display font-extrabold tracking-tight text-foreground"
                >
                  {profile.name}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="mt-4 text-lg md:text-2xl font-display text-brand-accent"
                >
                  {profile.profession}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="mt-6 max-w-2xl mx-auto lg:mx-0 text-lg text-muted-foreground"
                >
                  {profile.bio}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="mt-8 flex justify-center lg:justify-start gap-4"
                >
                  <Button asChild size="lg" className="bg-brand-accent hover:bg-brand-accent-hover text-white">
                    <Link to="/contact">{t('home.getInTouch')}</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link to="/projects">{t('home.viewMyWork')}</Link>
                  </Button>
                </motion.div>
              </div>
              <HeroIllustration className="hidden lg:block" />
            </div>
          </div>
        </section>
        {/* Skills Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="py-16 md:py-24 bg-muted/50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold">{t('home.skillsTitle')}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{t('home.skillsDescription')}</p>
            </div>
            <div className="mt-12">
              <Tabs defaultValue={skills[0].category} className="w-full" dir={i18n.dir()}>
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-7">
                  {skills.map((skill) => (
                    <TabsTrigger key={skill.category} value={skill.category}>{skill.category}</TabsTrigger>
                  ))}
                </TabsList>
                {skills.map((skill) => (
                  <TabsContent key={skill.category} value={skill.category}>
                    <motion.div
                      key={skill.category} // Add key here to re-trigger animation on tab change
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Card className="mt-6">
                        <CardHeader>
                          <CardTitle className="flex items-center gap-3 text-xl font-display">
                            <span className="text-brand-accent-secondary">{iconMap[skill.category] || <Code className="h-6 w-6" />}</span>
                            {skill.category}
                          </CardTitle>
                          <CardDescription>{skill.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {skill.technologies.map((tech) => (
                              <Badge key={tech} variant="secondary" className="text-sm font-medium">{tech}</Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </div>
        </motion.section>
        {/* Latest Blog Posts Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="py-16 md:py-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold">{t('home.blogTitle')}</h2>
              <p className="mt-4 text-lg text-muted-foreground">{t('home.blogDescription')}</p>
            </div>
            <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              {featuredPost && (
                <motion.div
                  className="lg:col-span-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.5 }}
                  whileHover={{ y: -5, scale: 1.01 }}
                >
                  <Card className="h-full flex flex-col md:flex-row overflow-hidden">
                    <div className="md:w-1/2">
                      <Link to={`/blog/${featuredPost.slug}`}>
                        <AspectRatio ratio={16 / 9} className="h-full">
                          <img src={featuredPost.imageUrl} alt={featuredPost.title} className="object-cover w-full h-full" />
                        </AspectRatio>
                      </Link>
                    </div>
                    <div className="flex flex-col justify-between p-6 md:w-1/2">
                      <div>
                        <Badge className="mb-2 bg-brand-accent-secondary text-white">{t('home.featuredPost')}</Badge>
                        <CardHeader className="p-0">
                          <CardTitle className="text-2xl font-display">{featuredPost.title}</CardTitle>
                          <CardDescription>{formatDate(featuredPost.date)}</CardDescription>
                        </CardHeader>
                        <CardContent className="p-0 mt-4">
                          <p className="text-muted-foreground line-clamp-3">{featuredPost.summary}</p>
                        </CardContent>
                      </div>
                      <CardFooter className="p-0 mt-4">
                        <Button asChild variant="ghost" className="group p-0 h-auto">
                          <Link to={`/blog/${featuredPost.slug}`}>
                            {t('blogList.readMore')} <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </Button>
                      </CardFooter>
                    </div>
                  </Card>
                </motion.div>
              )}
              <div className="space-y-8">
                {otherPosts.map((post, index) => (
                  <motion.div
                    key={post.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    whileHover={{ y: -5, scale: 1.03 }}
                  >
                    <Card className="h-full flex flex-col">
                      <CardHeader>
                        <CardTitle className="text-xl font-display">{post.title}</CardTitle>
                        <CardDescription>{formatDate(post.date)}</CardDescription>
                      </CardHeader>
                      <CardContent className="flex-grow">
                        <p className="text-muted-foreground text-sm line-clamp-2">{post.summary}</p>
                      </CardContent>
                      <CardFooter>
                        <Button asChild variant="ghost" className="group">
                          <Link to={`/blog/${post.slug}`}>
                            {t('blogList.readMore')} <ArrowRight className="ms-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </Link>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="mt-12 text-center">
              <Button asChild variant="outline" size="lg">
                <Link to="/blog">{t('home.viewAllPosts')}</Link>
              </Button>
            </div>
          </div>
        </motion.section>
      </div>
    </>
  );
}