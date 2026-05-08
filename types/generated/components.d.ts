import type { Schema, Struct } from '@strapi/strapi';

export interface DeportesReglasDeFutbol extends Struct.ComponentSchema {
  collectionName: 'components_deportes_reglas_de_futbols';
  info: {
    displayName: 'Reglas de Futbol';
  };
  attributes: {
    cambios_jugadores: Schema.Attribute.Integer;
    Duracion_de_tiempo: Schema.Attribute.Integer;
    Tiempos_de_juego: Schema.Attribute.Integer;
    Tipo_superficie: Schema.Attribute.Enumeration<
      ['Hierba', 'Madera', 'Pista', 'Artificial']
    >;
  };
}

export interface DeportesReglasDeTenis extends Struct.ComponentSchema {
  collectionName: 'components_deportes_reglas_de_tenis';
  info: {
    displayName: 'Reglas de Tenis';
  };
  attributes: {
    Cantidad_de_Sets: Schema.Attribute.Integer;
    Tipo_superficie: Schema.Attribute.Enumeration<
      ['Arcilla', 'Pista', 'Hierba']
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'deportes.reglas-de-futbol': DeportesReglasDeFutbol;
      'deportes.reglas-de-tenis': DeportesReglasDeTenis;
    }
  }
}
