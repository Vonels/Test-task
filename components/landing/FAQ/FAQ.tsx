import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import Container from "@/components/layout/Container";

import styles from "./FAQ.module.css";

const faq = [
  {
    question: "How does AI generate emails?",
    answer:
      "Our AI analyzes your topic, tone and preferred length to generate professional emails in seconds.",
  },
  {
    question: "Can I customize the tone?",
    answer:
      "Yes. Choose from professional, friendly, casual, persuasive and many other writing styles.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. Your data is encrypted and never shared with third parties.",
  },
  {
    question: "Can I copy generated emails?",
    answer: "Yes. Every generated email can be copied with a single click.",
  },
  {
    question: "Do I need an OpenAI account?",
    answer: "No. Everything works directly inside the application.",
  },
  {
    question: "Is there a free plan?",
    answer:
      "Yes. You can start for free and upgrade whenever you need more generations.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className={styles.faq}>
      <Container>
        {/* Header */}

        <div className={styles.header}>
          <span className={styles.badge}>FAQ</span>

          <h2 className={styles.title}>
            Frequently Asked
            <br />
            Questions
          </h2>

          <p className={styles.description}>
            Everything you need to know before getting started.
          </p>
        </div>

        {/* Accordion */}

        <Accordion type="single" collapsible className={styles.accordion}>
          {faq.map((item) => (
            <AccordionItem
              key={item.question}
              value={item.question}
              className={styles.item}
            >
              <AccordionTrigger className={styles.trigger}>
                {item.question}
              </AccordionTrigger>

              <AccordionContent className={styles.content}>
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
