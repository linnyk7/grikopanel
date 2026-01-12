'use client';

import { useState } from 'react';
import {
  Target,
  Waves,
  Radius,
  Touchpad,
} from 'lucide-react';
import { Logo } from '@/components/logo';
import { FeatureCard } from '@/components/feature-card';
import { useToast } from '@/hooks/use-toast';

type Feature =
  | 'headPrecision'
  | 'removeShake'
  | 'headLimitControl'
  | 'repairTouch';

const featuresConfig = {
  headPrecision: {
    icon: <Target className="w-6 h-6" />,
    title: 'Head Precision',
    description: 'Fine-tune headshot accuracy.',
  },
  removeShake: {
    icon: <Waves className="w-6 h-6" />,
    title: 'Remover Tremedeira',
    description: 'Improve aim stability.',
  },
  headLimitControl: {
    icon: <Radius className="w-6 h-6" />,
    title: 'Controle de Head Limit',
    description: 'Stay on target.',
  },
  repairTouch: {
    icon: <Touchpad className="w-6 h-6" />,
    title: 'Reparar Touch',
    description: 'Smoother controls.',
  },
};

export default function Home() {
  const [activeFeatures, setActiveFeatures] = useState<Record<Feature, boolean>>({
    headPrecision: false,
    removeShake: true,
    headLimitControl: false,
    repairTouch: false,
  });

  const { toast } = useToast();

  const handleToggle = (feature: Feature, isActive: boolean) => {
    setActiveFeatures((prev) => ({ ...prev, [feature]: isActive }));

    if (isActive) {
      toast({
        title: 'Sucesso!',
        description: 'Função ativada com sucesso.',
      });
    }
  };

  return (
    <>
      <main className="flex min-h-dvh flex-col items-center p-4 sm:p-8 bg-background text-foreground font-body">
        <div className="w-full max-w-md mx-auto">
          <Logo />
          <div className="text-center px-4">
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground font-headline [text-shadow:0_0_15px_hsl(var(--primary))]">
              Griko Panel
            </h1>
            <p className="mt-2 text-muted-foreground max-w-sm mx-auto">
              Este painel foi desenvolvido para deixar sua sensibilidade mais estável, mira mais precisa e movimentos mais consistentes.
            </p>
          </div>
          <div className="space-y-4 mt-8">
            {(Object.keys(featuresConfig) as Feature[]).map((featureKey) => (
              <FeatureCard
                key={featureKey}
                icon={featuresConfig[featureKey].icon}
                title={featuresConfig[featureKey].title}
                description={featuresConfig[featureKey].description}
                isActive={activeFeatures[featureKey]}
                onToggle={(isActive) => handleToggle(featureKey, isActive)}
              />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
