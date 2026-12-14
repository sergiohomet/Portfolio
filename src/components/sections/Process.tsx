"use client";

import { Section } from "../Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Route } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { FadeIn, Stagger, StaggerItem } from "../ui/fade-in";

export default function Process() {
  const { t } = useLanguage();

  return (
    <Section id="proceso">
      <FadeIn direction="up">
        <h2 className="flex items-center gap-3 font-headline text-2xl sm:text-3xl font-bold text-primary mb-3 justify-center">
          <Route className="w-8 h-8" />
          {t.process.sectionTitle}
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">{t.process.subtitle}</p>
      </FadeIn>

      <Stagger className="grid gap-5 md:grid-cols-3">
        {t.process.steps.map((step, index) => (
          <StaggerItem key={step.title}>
            <Card className="h-full shadow-lg">
              <CardHeader>
                <span className="font-headline text-4xl font-bold text-primary/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <CardTitle className="text-xl font-headline">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{step.text}</p>
              </CardContent>
            </Card>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
