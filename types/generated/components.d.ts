import type { Schema, Struct } from '@strapi/strapi';

export interface GeneralUrl extends Struct.ComponentSchema {
  collectionName: 'components_general_urls';
  info: {
    displayName: 'url';
    icon: 'link';
  };
  attributes: {
    descripcion: Schema.Attribute.String;
    tipo: Schema.Attribute.Enumeration<
      [
        'documentacion',
        'evidencia',
        'referencia',
        'video',
        'audio',
        'imagen',
        'manual',
        'otro',
      ]
    >;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'general.url': GeneralUrl;
    }
  }
}
