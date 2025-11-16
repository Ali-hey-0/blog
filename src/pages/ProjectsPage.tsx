import { getProjects, getProfile } from '@/data/content';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Link } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { useTranslation } from 'react-i18next';
export function ProjectsPage() {
  const { t } = useTranslation();
  const projects = getProjects(t);
  const profile = getProfile(t);
  const projectsPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": `${t('projects.title')} | ${profile.name}`,
    "description": t('projects.description'),
    "url": "https://artisan-ai-blog.pages.dev/projects"
  };
  return (
    <>
      <Seo
        title={`${t('projects.title')} | ${profile.name}`}
        description={t('projects.description')}
        schema={projectsPageSchema}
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
              {t('projects.title')}
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('projects.description')}
            </p>
          </motion.div>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                  boxShadow: '0 0 25px hsl(var(--brand-accent-secondary) / 0.3)'
                }}
              >
                <Card className="h-full flex flex-col">
                  <CardHeader>
                    <CardTitle className="text-2xl font-display">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <Badge key={tech} variant="secondary">{tech}</Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-end gap-2">
                    <Button asChild variant="outline" size="sm">
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        {t('projects.github')}
                      </a>
                    </Button>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <span tabIndex={project.liveUrl === '#' ? 0 : undefined}>
                            {project.liveUrl === '/' ? (
                              <Button asChild variant="outline" size="sm">
                                <Link to="/">
                                  <ExternalLink className="mr-2 h-4 w-4" />
                                  {t('projects.liveDemo')}
                                </Link>
                              </Button>
                            ) : (
                              <Button asChild variant="outline" size="sm" disabled={project.liveUrl === '#'}>
                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                  <ExternalLink className="mr-2 h-4 w-4" />
                                  {t('projects.liveDemo')}
                                </a>
                              </Button>
                            )}
                          </span>
                        </TooltipTrigger>
                        {project.liveUrl === '#' && (
                          <TooltipContent>
                            <p>{t('projects.demoNotAvailable')}</p>
                          </TooltipContent>
                        )}
                      </Tooltip>
                    </TooltipProvider>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}