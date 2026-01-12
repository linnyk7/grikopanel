'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Loader2 } from 'lucide-react';

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
  isActive: boolean;
  onToggle: (active: boolean) => void;
  isLoading?: boolean;
};

export function FeatureCard({
  icon,
  title,
  description,
  isActive,
  onToggle,
  isLoading = false,
}: FeatureCardProps) {
  return (
    <Card
      className={cn(
        'p-4 transition-all duration-300 bg-card border-border/50',
        isActive && 'border-primary/50 shadow-[0_0_15px_hsl(var(--primary)/0.25)]'
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className={cn('transition-colors', isActive ? 'text-primary' : 'text-foreground/80')}>
            {icon}
          </div>
          <div>
            <h3 className="font-semibold font-headline">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
          </div>
        </div>
        {isLoading ? (
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
        ) : (
          <Switch
            checked={isActive}
            onCheckedChange={onToggle}
            aria-label={`Toggle ${title}`}
          />
        )}
      </div>
    </Card>
  );
}
