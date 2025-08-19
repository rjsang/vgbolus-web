export interface BolusRequest {
  carbohydrateGrams: number;
  fatGrams: number;
  proteinGrams: number;
}

export interface WarsawRequest {
  carbohydrateGrams: number;
  fatGrams: number;
  proteinGrams: number;
}

export interface BolusResponse {
  upfrontCarbs: number;
  extendedCarbs: number;
  extendDurationMinutes: number;
}