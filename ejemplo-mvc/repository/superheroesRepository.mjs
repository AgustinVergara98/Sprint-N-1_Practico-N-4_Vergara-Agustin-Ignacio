import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import SuperheroesDataSource from './superheroesDataSource.mjs';
import Superheroe from '../models/superheroe.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default class SuperheroesFileRepository extends SuperheroesDataSource {
  constructor() {
    super();
    this.filePath = path.join(__dirname, '../superheroes.txt');
  }

  obtenerTodos() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf-8');
      const superheroesData = JSON.parse(data);
      return superheroesData.map(hero => new Superheroe(
        hero.id,
        hero.nombreSuperHeroe,
        hero.nombreReal,
        hero.nombreSociedad,
        hero.edad,
        hero.planetaOrigen,
        hero.debilidad,
        hero.poder,
        hero.habilidadEspecial,
        hero.aliado,
        hero.enemigo
      ));
    } catch (error) {
      console.error('Error al leer el archivo:', error);
      return [];
    }
  }
}