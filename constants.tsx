
import React from 'react';
import { ChefHat, Flame, Wind, Package, Info, ShieldCheck } from 'lucide-react';
import { LogisticFormat, NutritionalValue, PreparationMethod } from './types';

export const COLORS = {
  primary: '#16a34a', // Emerald/Green
  secondary: '#ffffff',
  text: '#000000',
};

export const LOGISTIC_DATA: LogisticFormat[] = [
  {
    type: "Bolsa x 2 Unidades",
    ean: "8437024322696",
    packaging: "Caja de 60 paquetes"
  },
  {
    type: "Bolsa x 10 Unidades",
    ean: "8437024322061",
    packaging: "Caja de 50 paquetes"
  }
];

export const NUTRITIONAL_VALUES: NutritionalValue[] = [
  { label: "Valor Energético", value: "151 kcal" },
  { label: "Grasas", value: "3.6g", unit: "(1.4g saturadas)" },
  { label: "Hidratos de Carbono", value: "21g" },
  { label: "Proteínas", value: "7g" },
  { label: "Sal", value: "0.37g" }
];

export const PREPARATION_METHODS: PreparationMethod[] = [
  {
    title: "Sartén / Freidora",
    icon: "flame",
    temp: "180ºC",
    time: "5-6 minutos",
    note: "Sumergir en aceite abundante hasta dorar."
  },
  {
    title: "Airfryer",
    icon: "wind",
    temp: "180ºC",
    time: "8-10 minutos",
    note: "Cocinar directamente sin descongelar."
  }
];
