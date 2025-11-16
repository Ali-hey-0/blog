import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
const newsletterSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email." }),
});
export function NewsletterSignup() {
  const { t } = useTranslation();
  const form = useForm<z.infer<typeof newsletterSchema>>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });
  function onSubmit(values: z.infer<typeof newsletterSchema>) {
    // Mock submission
    console.log("Newsletter signup:", values);
    toast.success("You're subscribed!", {
      description: "Thanks for joining. Look out for updates in your inbox.",
    });
    form.reset();
  }
  return (
    <div className="max-w-md">
      <h3 className="font-display text-lg font-semibold">{t('newsletter.title')}</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        {t('newsletter.prompt')}
      </p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="mt-4 flex gap-2">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="flex-grow">
                <FormControl>
                  <Input type="email" placeholder={t('newsletter.placeholder')} {...field} />
                </FormControl>
                <FormMessage className="text-xs" />
              </FormItem>
            )}
          />
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button type="submit" className="bg-brand-accent hover:bg-brand-accent-hover text-white" aria-label="Subscribe to newsletter">
              <Send className="h-4 w-4" />
            </Button>
          </motion.div>
        </form>
      </Form>
    </div>
  );
}