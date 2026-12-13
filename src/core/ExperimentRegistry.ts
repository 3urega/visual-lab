/**
 * @deprecated Usar `getExperimentCatalog` y `loadExperiment` para evitar importar Skia
 * en el bundle inicial (requerido en web con CanvasKit).
 */
export { getExperimentCatalog as getAllExperiments } from './experimentCatalog';
export { getExperimentMetaById as getExperimentById } from './experimentCatalog';
export { loadExperiment } from './loadExperiment';