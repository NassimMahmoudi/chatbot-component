import React, { useMemo } from 'react';
import type { ComponentMessage } from '../types';

export interface ComponentRegistry {
  [name: string]: React.ComponentType<any>;
}

interface GenerativeRendererProps {
  message: ComponentMessage;
  registry: ComponentRegistry;
  fallback?: React.ReactNode;
}

export const GenerativeRenderer: React.FC<GenerativeRendererProps> = ({
  message,
  registry,
  fallback = null,
}) => {
  const Component = useMemo(() => registry[message.name], [message.name, registry]);

  if (!Component) {
    console.warn(`Component "${message.name}" not found in generative UI registry.`);
    return <>{fallback}</>;
  }

  return <Component {...message.props} />;
};
