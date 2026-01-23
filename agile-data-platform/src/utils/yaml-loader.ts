import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';

export function loadYaml<T = any>(filePath: string): T {
  try {
    const fullPath = path.join(process.cwd(), 'src/data', filePath);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    return yaml.load(fileContents) as T;
  } catch (error) {
    console.error(`Error loading YAML file: ${filePath}`, error);
    throw error;
  }
}