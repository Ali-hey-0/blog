import { profile, skills } from '@/data/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { User, Code, Cpu, Server } from 'lucide-react';
import { AboutIllustration } from '@/components/Illustrations';
const iconMap: { [key: string]: React.ReactNode } = {
  Frontend: <Code className="h-6 w-6 text-brand-accent" />,
  Backend: <Server className="h-6 w-6 text-brand-accent" />,
  'AI/ML': <Cpu className="h-6 w-6 text-brand-accent" />,
  'DevOps & Cloud': <Server className="h-6 w-6 text-brand-accent" />,
};
export function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-16 md:py-24 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-foreground">
            About Me
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            A glimpse into my professional journey and technical toolkit.
          </p>
        </motion.div>
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-8 text-lg text-muted-foreground leading-relaxed"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-2xl font-display">
                  <User className="h-6 w-6 text-brand-accent" />
                  My Story
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <AboutIllustration className="w-48 h-auto mx-auto mb-6" />
                <p>
                  I'm {profile.name}, a {profile.profession} based in {profile.location}. My passion lies at the intersection of web development and artificial intelligence. I thrive on building scalable, efficient, and intelligent applications that solve real-world problems.
                </p>
                <p>
                  My journey began with a curiosity for how the web works, which quickly evolved into a deep dive into full-stack development. I've honed my skills in creating seamless user experiences with modern frontend frameworks and building robust, scalable backends.
                </p>
                <p>
                  The rise of accessible AI opened up a new frontier for me. I'm fascinated by the potential of Large Language Models and serverless technology to create a new generation of applications. My focus is on leveraging edge computing to make AI faster, more accessible, and more private. I'm a firm believer in open-source and contribute to the community whenever I can.
                </p>
              </CardContent>
            </Card>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="space-y-8"
          >
            <h2 className="text-3xl font-display font-bold text-center lg:text-left">My Toolkit</h2>
            {skills.map((skillCategory, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl font-display">
                    {iconMap[skillCategory.category] || <Code className="h-6 w-6 text-brand-accent" />}
                    {skillCategory.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {skillCategory.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-sm">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}