import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Code, BrainCircuit, GitBranch, Shield } from 'lucide-react';
import { profile, skills, blogPosts } from '@/data/content';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { HeroIllustration } from '@/components/Illustrations';
const iconMap: { [key: string]: React.ReactNode } = {
  "Frontend Development": <Code className="h-8 w-8 text-brand-accent-secondary" />,
  "Backend & Full-Stack": <Code className="h-8 w-8 text-brand-accent-secondary" />,
  "Machine Learning & Deep Learning": <BrainCircuit className="h-8 w-8 text-brand-accent-secondary" />,
  "Version Control": <GitBranch className="h-8 w-8 text-brand-accent-secondary" />,
  "Cybersecurity": <Shield className="h-8 w-8 text-brand-accent-secondary" />,
};
const featuredSkills = skills.filter(s =>
  ["Frontend Development", "Backend & Full-Stack", "Machine Learning & Deep Learning", "Cybersecurity"].includes(s.category)
);
export function HomePage() {
  return (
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
                  <Link to="/contact">Get in Touch</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/projects">View My Work</Link>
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
            <h2 className="text-3xl md:text-4xl font-display font-bold">Core Skills</h2>
            <p className="mt-4 text-lg text-muted-foreground">My technical toolkit for building modern applications.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredSkills.map((skill, index) => (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.03 }}
              >
                <Card className="text-center h-full">
                  <CardHeader>
                    <div className="mx-auto bg-secondary p-4 rounded-full w-fit">
                      {iconMap[skill.category]}
                    </div>
                    <CardTitle className="mt-4 font-display text-xl">{skill.category}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap justify-center gap-2">
                      {skill.technologies.slice(0, 5).map((tech) => (
                        <Badge key={tech} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
            <h2 className="text-3xl md:text-4xl font-display font-bold">From the Blog</h2>
            <p className="mt-4 text-lg text-muted-foreground">My latest articles and tutorials.</p>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(0, 3).map((post, index) => (
              <motion.div
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.03 }}
              >
                <Card className="h-full flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-2xl font-display">{post.title}</CardTitle>
                    <CardDescription>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{post.summary}</p>
                  </CardContent>
                  <CardFooter>
                    <Button asChild variant="ghost" className="group">
                      <Link to={`/blog/${post.slug}`}>
                        Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/blog">View All Posts</Link>
            </Button>
          </div>
        </div>
      </motion.section>
    </div>
  );
}