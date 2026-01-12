'use client';

import { useState, useTransition } from 'react';
import {
  Target,
  Waves,
  Radius,
  Touchpad,
  Zap,
} from 'lucide-react';
import { Logo } from '@/components/logo';
import { FeatureCard } from '@/components/feature-card';
import { useToast } from '@/hooks/use-toast';
import { optimizePerformance } from '@/ai/flows/optimize-performance-with-ai';
import type { OptimizePerformanceOutput } from '@/ai/flows/optimize-performance-with-ai';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

type Feature =
  | 'headPrecision'
  | 'removeShake'
  | 'headLimitControl'
  | 'repairTouch'
  | 'boostPerformance';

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
  boostPerformance: {
    icon: <Zap className="w-6 h-6" />,
    title: 'Boost Performance',
    description: 'Optimize for higher framerates.',
  },
};

export default function Home() {
  const [activeFeatures, setActiveFeatures] = useState<Record<Feature, boolean>>({
    headPrecision: false,
    removeShake: true,
    headLimitControl: false,
    repairTouch: false,
    boostPerformance: false,
  });

  const [isBoosting, startTransition] = useTransition();
  const [boostResult, setBoostResult] = useState<OptimizePerformanceOutput | null>(null);

  const { toast } = useToast();

  const handleToggle = (feature: Feature, isActive: boolean) => {
    setActiveFeatures((prev) => ({ ...prev, [feature]: isActive }));

    if (isActive) {
      toast({
        title: 'Sucesso!',
        description: 'Função ativada com sucesso.',
      });

      if (feature === 'boostPerformance') {
        startTransition(async () => {
          try {
            const result = await optimizePerformance({
              currentRunningApps:
                'Discord, Google Chrome, Spotify, Steam Client, OBS Studio',
            });
            setBoostResult(result);
          } catch (error) {
            console.error('Performance optimization failed:', error);
            toast({
              variant: 'destructive',
              title: 'Erro',
              description: 'Não foi possível otimizar a performance.',
            });
            // Revert toggle on error
            setActiveFeatures((prev) => ({ ...prev, boostPerformance: false }));
          }
        });
      }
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
                isLoading={featureKey === 'boostPerformance' && isBoosting}
              />
            ))}
          </div>
        </div>
      </main>

      <AlertDialog open={!!boostResult} onOpenChange={(open) => !open && setBoostResult(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <Zap className="text-primary" /> Performance Otimizada!
            </AlertDialogTitle>
            <AlertDialogDescription>
              A análise foi concluída. Aqui estão as sugestões para melhorar seu FPS.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="my-4 text-sm">
            <p className="font-semibold text-foreground">Aplicativos sugeridos para fechar:</p>
            <p className="text-muted-foreground">{boostResult?.suggestedAppsToClose}</p>
            <p className="font-semibold text-foreground mt-4">Ganho de performance estimado:</p>
            <p className="text-muted-foreground">{boostResult?.estimatedPerformanceBoost}</p>
          </div>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setBoostResult(null)}>Entendido</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
