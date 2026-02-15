
export interface LogisticFormat {
  type: string;
  ean: string;
  packaging: string;
}

export interface NutritionalValue {
  label: string;
  value: string;
  unit?: string;
}

export interface PreparationMethod {
  title: string;
  icon: string;
  temp: string;
  time: string;
  note?: string;
}
