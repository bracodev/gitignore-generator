import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';

interface MinifyDataResult {
  inputSizeBytes: number;
  outputSizeBytes: number;
  savedBytes: number;
  savedPercentage: string;
}

async function minifyJsonFile(
  sourceFilePath: string,
  destinationFilePath: string
): Promise<MinifyDataResult> {
  const rawJsonContent = await readFile(sourceFilePath, 'utf-8');
  const parsedJsonData: unknown = JSON.parse(rawJsonContent);
  const minifiedJsonContent = JSON.stringify(parsedJsonData);

  await mkdir(dirname(destinationFilePath), { recursive: true });
  await writeFile(destinationFilePath, minifiedJsonContent, 'utf-8');

  const inputSizeBytes = Buffer.byteLength(rawJsonContent, 'utf-8');
  const outputSizeBytes = Buffer.byteLength(minifiedJsonContent, 'utf-8');
  const savedBytes = inputSizeBytes - outputSizeBytes;
  const savedPercentage =
    inputSizeBytes > 0
      ? ((savedBytes / inputSizeBytes) * 100).toFixed(2)
      : '0.00';

  return {
    inputSizeBytes,
    outputSizeBytes,
    savedBytes,
    savedPercentage,
  };
}

async function executeMinification(): Promise<void> {
  const projectRootDirectory = process.cwd();
  const sourceDataPath = resolve(projectRootDirectory, 'src/data/data.json');
  const destinationDataPath = resolve(projectRootDirectory, 'public/data.json');

  const result = await minifyJsonFile(sourceDataPath, destinationDataPath);

  console.log(
    `data.json minificado: ${result.inputSizeBytes} B -> ${result.outputSizeBytes} B (-${result.savedBytes} B, ${result.savedPercentage}%)`
  );
}

executeMinification().catch((error: unknown) => {
  console.error('Error al minificar src/data/data.json:', error);
  process.exit(1);
});