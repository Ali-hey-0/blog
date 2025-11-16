import React from 'react';
interface SeoProps {
  schema: Record<string, any>;
}
export const Seo: React.FC<SeoProps> = ({ schema }) => {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};