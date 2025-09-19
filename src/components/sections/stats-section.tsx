'use client';

import { motion } from 'framer-motion';
import { Users, Calendar, Briefcase } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '30+',
    label: 'Članova tima',
  },
  {
    icon: Calendar,
    value: '8+',
    label: 'Godina iskustva',
  },
  {
    icon: Briefcase,
    value: '80+',
    label: 'Završenih projekata',
  },
];

const statVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: 'easeOut',
    },
  }),
};

export default function StatsSection() {
  return (
    <section className="py-20 bg-card/40">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              custom={index}
              variants={statVariants}
              className="p-6"
            >
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { delay: index * 0.2 + 0.5, type: 'spring' } }}
              >
                <stat.icon className="h-12 w-12 text-primary mx-auto mb-4" />
              </motion.div>
              <div className="text-5xl font-bold font-headline text-foreground">{stat.value}</div>
              <p className="text-muted-foreground mt-2 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
        <motion.p 
          className="text-center text-muted-foreground mt-10 max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          Pored samostalnih projekata, naš tim je doprineo i mnogim velikim sistemima kroz značajna učešća na manjim delovima projekta.
        </motion.p>
      </div>
    </section>
  );
}
